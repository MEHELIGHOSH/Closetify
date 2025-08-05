import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    SafeAreaView,
    Alert,
    Image,
} from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';
import Footer from '../components/Footer';
import api from '../api';
import * as ImagePicker from 'expo-image-picker';
import { auth } from '../../firebaseConfig';
// Import your Figma-exported image buttons
import save_look_btn_img from '../../assets/save_look_btn.png';         // Update path & filename
import generate_new_look_btn_img from '../../assets/generate_new_look_btn.png'; // Update path & filename

const initialMessages = [
    { id: '1', text: "Photo uploaded successfully! I detected: Light gray shorts, Light pink vest.", sender: 'bot' },
    { id: '2', text: "Okay, I’m ready to help you style. What’s the mood or occasion you’re dressing for today?", sender: 'bot' },
    { id: '3', text: "brunch with friends.", sender: 'user' },
    { id: '4', text: 'Try the light grey shorts with the light pink vest! Add white sneakers and a straw bag for a cute and casual brunch look.', sender: 'bot' },
];

const ChatScreen = ({ navigation }) => {
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState('');
    const chatViewRef = useRef();
    const flatListRef = useRef(null);

    const handleSend = async () => {
        if (input.trim() === '') return;

        const newUserMsg = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, newUserMsg]);
        setInput('');

        try {
            const formattedMessages = messages.map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'assistant',
                parts: [{ text: msg.text }]
            }));

            // Add the latest user message
            formattedMessages.push({
                role: 'user',
                parts: [{ text: input }]
            });

            const response = await api.post('/ai-chat/generate-outfit', {
                messages: formattedMessages,
            });

            const botReplyText = response.data.outfitSuggestion || 'Sorry, no suggestion available';

            const botMsg = {
                id: (Date.now() + 1).toString(),
                text: botReplyText,
                sender: 'bot',
            };

            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error('Error generating outfit:', error);

            // Show backend error message if available
            if (error.response && error.response.data && error.response.data.error) {
                alert('Error: ' + error.response.data.error);
            } else {
                alert('Error connecting to AI service. Please try again later.');
            }
            const errorBotMsg = {
                id: (Date.now() + 2).toString(),
                text: 'Error connecting to AI service. Please try again later.',
                sender: 'bot',
            };
            setMessages(prev => [...prev, errorBotMsg]);
        }

        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    };
    const handlePickImageAndUpload = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            alert('Permission denied for media library.');
            return;
        }
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });
        if (result.cancelled || !result.assets || result.assets.length === 0) return;

        const localUri = result.assets[0].uri;
        const filename = localUri.split('/').pop();
        const match = filename.match(/\.(\w+)$/);
        const type = match ? `image/${match[1]}` : `image`;

        const formData = new FormData();
        formData.append('image', { uri: localUri, name: filename, type });

        try {
            const user = auth.currentUser;
            if (!user) {
                alert('User not logged in');
                return;
            }
            const idToken = await user.getIdToken();

            const response = await api.post('/ai-chat/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${idToken}`,
                },
            });
            alert('Image uploaded successfully!');
            console.log('Upload response:', response.data);
        } catch (error) {
            alert('Image upload failed');
            console.error(error);
        }
    };
    const renderItem = ({ item }) => (
        <View
            style={[
                styles.messageBubble,
                item.sender === 'user' ? styles.userBubble : styles.botBubble,
            ]}
        >
            <Text
                style={[
                    styles.messageText,
                    item.sender === 'user' ? styles.userText : styles.botText,
                ]}
            >
                {item.text}
            </Text>
        </View>
    );

    const handleSaveLook = async () => {
        try {
            const { status } = await MediaLibrary.requestPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission required', 'Permission to access gallery is needed to save images.');
                return;
            }
            const uri = await captureRef(chatViewRef, {
                format: 'png',
                quality: 0.9,
            });
            await MediaLibrary.saveToLibraryAsync(uri);
            Alert.alert('Saved!', 'The look has been saved to your gallery.');
        } catch (error) {
            Alert.alert('Error', "Couldn't save the look.");
        }
    };

    const handleGenerateNewLook = () => {
        // Reset the chat to initial messages
        setMessages(initialMessages);
        setInput('');
        // Optionally scroll to top
        setTimeout(() => flatListRef.current?.scrollToOffset({ offset: 0, animated: true }), 100);

    };

    return (
        <SafeAreaView style={styles.outerContainer}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
            >
                <View style={styles.container} ref={chatViewRef} collapsable={false}>
                    {/* Chat Messages */}
                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.messagesList}
                        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                    />

                    {/* Message Input Box */}
                    <View style={styles.inputBar}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Type your message..."
                            placeholderTextColor="#999"
                            value={input}
                            onChangeText={setInput}
                            onSubmitEditing={handleSend}
                            returnKeyType="send"
                        />
                        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                            <Text style={styles.sendText}>Send</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>

            {/* Image Buttons Section */}
            <View style={styles.buttonsRow}>
                <TouchableOpacity onPress={handleSaveLook} style={styles.imgBtn}>
                    <Image
                        source={save_look_btn_img}
                        style={styles.buttonImage}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
                <TouchableOpacity onPress={handlePickImageAndUpload} style={styles.imgBtn}>
                    <Text style={{ color: '#ff7d75', fontWeight: 'bold', fontSize: 16 }}>
                        Upload Image
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Footer always at the bottom */}
            <Footer onPressTab={() => {}} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        paddingHorizontal: 0,
        paddingTop: 8,
        backgroundColor: '#fff',
        justifyContent: 'flex-end',
    },
    messagesList: {
        paddingHorizontal: 16,
        paddingBottom: 8,
        paddingTop: 16,
    },
    messageBubble: {
        maxWidth: '85%',
        borderRadius: 14,
        paddingVertical: 10,
        paddingHorizontal: 18,
        marginVertical: 4,
        alignSelf: 'flex-start',
        elevation: 1,
    },
    userBubble: {
        backgroundColor: '#e5e5e5',
        alignSelf: 'flex-end',
        borderTopRightRadius: 0,
    },
    botBubble: {
        backgroundColor: '#ffcdc7',
        alignSelf: 'flex-start',
        borderTopLeftRadius: 0,
    },
    messageText: {
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
    },
    userText: {
        color: '#333',
    },
    botText: {
        color: '#444',
    },
    inputBar: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderColor: '#eee',
        backgroundColor: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 8,
        alignItems: 'center',
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
        color: '#222',
        backgroundColor: '#f7f7f7',
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginRight: 8,
    },
    sendButton: {
        backgroundColor: '#ff7d75',
        borderRadius: 22,
        paddingVertical: 10,
        paddingHorizontal: 18,
    },
    sendText: {
        color: '#fff',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 15,
    },
    buttonsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        marginBottom: 9,
        marginTop: 3,
    },
    imgBtn: {
        marginHorizontal: 4,
    },
    buttonImage: {
        width: 136, // Set these according to your Figma export!
        height: 90,
    },
});

export default ChatScreen;
