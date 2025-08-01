import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    StyleSheet
} from 'react-native';
// Import Figma-exported assets (update paths as needed)
import closetify_logo from '../../assets/closetify_logo.png';
import username_icon from '../../assets/username_icon.png';
import password_icon from '../../assets/password_icon.png';
import login_button_img from '../../assets/login_button.png';
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import axios from "axios";
import { useNavigation } from '@react-navigation/native';


const LoginScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigation = useNavigation();
    const handleLogin = async () => {
        try {
            const result = await signInWithEmailAndPassword(auth, username, password);
            const idToken = await result.user.getIdToken();

            // Send ID token to backend for verification
            const response = await axios.post(
                "https://backend-auth-g8az.onrender.com/auth/login",
                { idToken },
                { withCredentials: true }
            );

            console.log("Login success:", response.data.message);
            navigation.navigate("Explore");
        } catch (err) {
            console.error("Login failed:", err);
        }
    };

    return (
        <View style={styles.container}>
            <Image source={closetify_logo} style={styles.logo} resizeMode="contain" />
            <Text style={styles.title}>login</Text>

            {/* Username Field */}
            <View style={styles.inputContainer}>
                <Text style={styles.fieldLabel}>username</Text>
                <View style={styles.labelUnderline}></View>
                <View style={styles.iconInputRow}>
                    <Image source={username_icon} style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                        keyboardType="default"
                    />
                </View>
            </View>

            {/* Password Field */}
            <View style={styles.inputContainer}>
                <Text style={styles.fieldLabel}>password</Text>
                <View style={styles.labelUnderline}></View>
                <View style={styles.iconInputRow}>
                    <Image source={username_icon} style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                    />
                </View>
            </View>

            <TouchableOpacity>
                <Text style={styles.forgot}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login Button as Image */}
            <TouchableOpacity onPress={handleLogin}>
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
        marginBottom:-28,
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
        borderTopLeftRadius: 15,  // smaller radius
        borderTopRightRadius: 15,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        paddingHorizontal: 2,    // reduced horizontal padding
        paddingVertical: 6,       // reduced vertical padding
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
    forgot: {
        fontFamily: 'Poppins-Regular',
        fontSize: 18,
        color: '#888',
        marginTop: -8,
        marginBottom: 20,
        alignSelf: 'flex-start'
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

export default LoginScreen;
