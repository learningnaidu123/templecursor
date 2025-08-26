import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import FlashMessage from 'react-native-flash-message';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Screens
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import OTPVerificationScreen from './src/screens/auth/OTPVerificationScreen';
import ProfileSetupScreen from './src/screens/auth/ProfileSetupScreen';
import HomeScreen from './src/screens/HomeScreen';
import SadhanaScreen from './src/screens/SadhanaScreen';
import FeedScreen from './src/screens/FeedScreen';
import FamilyTreeScreen from './src/screens/FamilyTreeScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import LoadingScreen from './src/screens/LoadingScreen';

// Components
import CustomTabBar from './src/components/navigation/CustomTabBar';
import { authSlice } from './src/store/slices/authSlice';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarIcon: 'home',
          tabBarLabel: 'Home'
        }}
      />
      <Tab.Screen 
        name="Sadhana" 
        component={SadhanaScreen}
        options={{
          tabBarIcon: 'meditation',
          tabBarLabel: 'Sadhana'
        }}
      />
      <Tab.Screen 
        name="Feed" 
        component={FeedScreen}
        options={{
          tabBarIcon: 'forum',
          tabBarLabel: 'Feed'
        }}
      />
      <Tab.Screen 
        name="FamilyTree" 
        component={FamilyTreeScreen}
        options={{
          tabBarIcon: 'family-tree',
          tabBarLabel: 'Family'
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          tabBarIcon: 'settings',
          tabBarLabel: 'Settings'
        }}
      />
    </Tab.Navigator>
  );
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileComplete, setIsProfileComplete] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('userData');
      
      if (token && userData) {
        const user = JSON.parse(userData);
        setIsAuthenticated(true);
        setIsProfileComplete(user.isProfileComplete || false);
        
        // Update Redux store
        store.dispatch(authSlice.actions.setUser(user));
        store.dispatch(authSlice.actions.setToken(token));
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Provider store={store}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isAuthenticated ? (
            // Auth Stack
            <>
              <Stack.Screen name="Welcome" component={WelcomeScreen} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
            </>
          ) : !isProfileComplete ? (
            // Profile Setup
            <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
          ) : (
            // Main App
            <Stack.Screen name="MainApp" component={TabNavigator} />
          )}
        </Stack.Navigator>
        <FlashMessage position="top" />
      </NavigationContainer>
    </Provider>
  );
};

export default App;