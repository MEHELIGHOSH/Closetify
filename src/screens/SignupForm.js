import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    StyleSheet
} from 'react-native';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import closetify_logo from '../../assets/closetify_logo.png';
import username_icon from '../../assets/username_icon.png';
import password_icon from '../../assets/password_icon.png';
import login_button_img from '../../assets/login_button.png'; // Use the same image for consistency
import { useNavigation } from '@react-navigation/native';
import api from '../api';
const SignupForm = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = async () => {
        try {
            // Create user with Firebase Authentication
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // Get Firebase ID token
            const idToken = await userCredential.user.getIdToken();

            // Send ID token to your backend to register user
            const response = await api.post('/auth/signup', { idToken });

            console.log("Signup success:", response.data.message);

            // Navigate after successful signup
            navigation.navigate('Explore');
        } catch (error) {
            console.error("Signup failed:", error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Image source={closetify_logo} style={styles.logo} resizeMode="contain" />
            <Text style={styles.title}>signup</Text>

            {/* Email Field */}
            <View style={styles.inputContainer}>
                <Text style={styles.fieldLabel}>email</Text>
                <View style={styles.labelUnderline}></View>
                <View style={styles.iconInputRow}>
                    <Image source={username_icon} style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                </View>
            </View>

            {/* Password Field */}
            <View style={styles.inputContainer}>
                <Text style={styles.fieldLabel}>password</Text>
                <View style={styles.labelUnderline}></View>
                <View style={styles.iconInputRow}>
                    <Image source={password_icon} style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                    />
                </View>
            </View>

            {/* Signup Button */}
            <TouchableOpacity onPress={handleSignup}>
                <Image source={login_button_img} style={styles.loginButtonImg} resizeMode="contain" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    logo: {
        height: 240,
        width: 240,
        marginBottom: -28,
    },
    title: {
        fontFamily: 'Poppins-Regular',
        fontSize: 28,
        color: '#333',
        fontWeight: 'italic',
        marginTop: -10,
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 2,
        textTransform: 'capitalize'
    },
    inputContainer: {
        width: '100%',
        marginBottom: 30,
    },
    iconInputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FF6F61',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        paddingHorizontal: 2,
        paddingVertical: 6,
    },
    icon: {
        width: 26,
        height: 26,
        marginRight: 10,
        resizeMode: 'contain'
    },
    input: {
        flex: 1,
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
        color: '#fff',
        backgroundColor: 'transparent',
        paddingVertical: 0,
    },
    underline: {
        height: 2,
        backgroundColor: '#333333',
        marginHorizontal: 16,
        marginTop: -1,
        borderRadius: 2
    },
    loginButtonImg: {
        width: 220,
        height: 48,
    },
    fieldLabel: {
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
        color: '#333',
        marginBottom: 2,
        textTransform: 'capitalize',
        marginLeft: 4
    },
    labelUnderline: {
        height: 2,
        backgroundColor: '#333333',
        marginBottom: 8,
        borderRadius: 1.5,
        width: '100%'
    },
});

export default SignupForm;
