import React from 'react';
import {
    View,
    Image,
    StyleSheet,
    TouchableOpacity,
    Text,
    Dimensions,
} from 'react-native';
import { useFonts, Poppins_400Regular } from '@expo-google-fonts/poppins';

const { width, height } = Dimensions.get('window');

export default function Welcome({ navigation }) {
    const [fontsLoaded] = useFonts({ Poppins_400Regular });
    if (!fontsLoaded) return null;
    return (
        <View style={styles.container}>
            <Image
                source={require('../../assets/welcome_background.png')}
                style={styles.bg}
                resizeMode="cover"
            />

            <Image
                source={require('../../assets/closetify_logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />

            <Text style={styles.tagline}>Fashion that finds you</Text>

            <View style={styles.buttonBlock}>
                <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => navigation.navigate('Login')}
                    style={styles.buttonWrapper}
                >
                    <Image
                        source={require('../../assets/login_button.png')}
                        style={styles.buttonImg}
                        resizeMode="contain"
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => navigation.navigate('Signup')}
                    style={[styles.buttonWrapper, { marginTop: 20 }]}
                >
                    <Image
                        source={require('../../assets/signup_button.png')}
                        style={styles.buttonImg}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bg: {
        position: 'absolute',
        width: width,
        height: height,
        left: 0,
        top: 0,
        zIndex: 0,
    },
    logo: {
        width: 260,
        height: 240,
        marginTop: -170,
        marginBottom: 24,
        zIndex: 2,
    },
    tagline: {
        fontFamily: 'Poppins_400Regular',
        color: '#000',
        fontSize: 26,
        letterSpacing: 1,
        textAlign: 'center',
        marginBottom: 60,
        zIndex: 2,
        marginTop: -40,
    },
    buttonBlock: {
        width: '100%',
        alignItems: 'center',
        zIndex: 2,
    },
    buttonWrapper: {
        width: '75%',
        alignItems: 'center',
    },
    buttonImg: {
        width: '100%',
        height: 50,
    },
});
