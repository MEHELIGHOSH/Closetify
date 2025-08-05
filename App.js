
// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SignupScreen from './src/screens/SignUpScreen';
import Explore from './src/screens/Explore';
import SignupForm from './src/screens/SignupForm';
import LoginScreen from './src/screens/LoginScreen';
import Welcome from './src/screens/Welcome';
import ChatScreen from './src/screens/chat';
const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Welcome" component={Welcome} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Signup" component={SignupScreen} />
                <Stack.Screen name="SignupForm" component={SignupForm} />
                <Stack.Screen name="Explore" component={Explore} />
                <Stack.Screen name="Chat" component={ChatScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}


