// Footer.js (Reusable Footer Component)
import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';

import house_icon from '../../assets/house_icon.png';
import people_icon from '../../assets/people_icon.png';
import camera_icon from '../../assets/camera_icon.png';
import message_icon from '../../assets/message_icon.png';
import profile_icon from '../../assets/profile_icon.png';

const Footer = ({ onPressTab }) => (
    <View style={styles.footer}>
        <TouchableOpacity onPress={() => onPressTab('home')}>
            <Image source={house_icon} style={styles.footerIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onPressTab('community')}>
            <Image source={people_icon} style={styles.footerIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onPressTab('camera')}>
            <Image source={camera_icon} style={styles.footerIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onPressTab('messages')}>
            <Image source={message_icon} style={styles.footerIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onPressTab('profile')}>
            <Image source={profile_icon} style={styles.footerIcon} />
        </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        backgroundColor: '#FF6F61',
        height: 80,
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '360',
    },
    footerIcon: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
    }
});

export default Footer;
