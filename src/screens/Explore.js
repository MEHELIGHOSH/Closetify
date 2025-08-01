// ExploreScreen.js
import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity, Linking} from 'react-native';
import closetify_logo from '../../assets/closetify_logo.png';
// Replace with your actual Figma button exports:
import dress_icon from '../../assets/dress_icon.png';
import cameraicon_sm from '../../assets/cameraicon_sm.png';

import Footer from '../components/Footer';

const ExploreScreen = ({ navigation }) => {
    const handleTab = (tab) => {
        // navigation logic here
        // Example: navigation.navigate(tab)
    };

    return (
        <View style={styles.container}>
            <Image source={closetify_logo} style={styles.logo} />
            <Text style={styles.exploreTitle}>Explore</Text>

            {/* Create an outfit button */}
            <TouchableOpacity
                style={[styles.actionButton, { justifyContent: 'center' }]}
                onPress={() => {/* handle create outfit */}}
            >
                <Image source={dress_icon} style={styles.actionIcon} />
            </TouchableOpacity>

            {/* Visualize an outfit button */}
            <TouchableOpacity
                style={[styles.actionButton, { justifyContent: 'center' }]}
                onPress={() => {
                    /* handle visualize outfit */
                    const url = 'https://flourishing-smakager-928f5f.netlify.app/';
                    Linking.openURL(url);
                }}
            >
                <Image source={cameraicon_sm} style={styles.actionIcon} />
            </TouchableOpacity>


            <View style={styles.spacer} />
            <Footer onPressTab={handleTab} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingTop: 64,
        paddingHorizontal: 18,
        paddingBottom: 0, // footer handled separately
    },
    logo: {
        width: 220,
        height: 220,
        resizeMode: 'contain',
        marginBottom: 6,
    },
    exploreTitle: {
        fontFamily: 'Poppins-SemiBold',
        fontSize: 32,
        marginBottom: 60,
        marginTop: -36,
        color: '#333',
        textShadowColor: 'rgba(0,0,0,0.09)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 2,
    },
    actionButton: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        alignItems: 'center',
        width: 250,
        height: 128,
        marginBottom: 20,
        elevation: 1,
    },
    buttonText: {
        fontFamily: 'Poppins-Medium',
        fontSize: 17,
        color: '#333',
        flex: 1,
    },
    actionIcon: {
        width: 340,
        height: 140,
        resizeMode: 'contain',

    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    spacer: {
        flex: 1
    },
});

export default ExploreScreen;
