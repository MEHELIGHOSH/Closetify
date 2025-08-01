import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    StyleSheet
} from 'react-native';

// Figma assets to import (update with your paths/names)
import closetify_logo from '../../assets/closetify_logo.png';
import signup_google_btn from '../../assets/signup_with_google.png';
import signup_email_btn from '../../assets/signup_with_email.png';
import { auth } from '../../firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigation } from '@react-navigation/native';
const SignupScreen = () => {
    const navigation = useNavigation();
    const handleEmailSignup = async () => {
        try {
            // after successful signup
            navigation.navigate('SignupForm');
        } catch (error) {
            Alert.alert("Signup Failed", error.message);
        }
    };
    return (
        <View style={styles.container}>
            <Image source={closetify_logo} style={styles.logo} resizeMode="contain" />

            <Text style={styles.title}>Sign up</Text>

            <Text style={styles.subtitle}>Continue with</Text>

            <TouchableOpacity style={styles.button} onPress={() => {/* handle Google signup */}}>
                <Image source={signup_google_btn} style={styles.buttonImg} resizeMode="cover" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleEmailSignup}>
                <Image source={signup_email_btn} style={styles.buttonImg} resizeMode="cover" />
            </TouchableOpacity>

            <Text style={styles.footerText}>
                By signing up, I agree to the Terms and Conditions and Privacy Policy
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    logo: {
        width: 290,
        height: 290,
        marginBottom: -70,
    },
    title: {
        fontFamily: 'Poppins-SemiBold',
        fontSize: 32,
        color: '#333',
        marginBottom: 80,
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 4 },
        shadowOpacity: 0.20,
        shadowRadius: 4,
        textAlign: 'center'
    },
    subtitle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 20,
        color: '#333',
        marginBottom: -6,
        marginLeft: -180,
    },
    button: {
        width: '90%',
        alignItems: 'center',
        marginVertical: 16,
    },
    buttonImg: {
        width: '300',
        height: 40,
        borderRadius: 20,
    },
    footerText: {
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        color: '#444',
        textAlign: 'center',
        marginTop: 24,
        opacity: 0.8
    }
});

export default SignupScreen;
