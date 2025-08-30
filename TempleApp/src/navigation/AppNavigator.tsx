import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from '../screens/HomeScreen';
import SadhanaScreen from '../screens/SadhanaScreen';
import FeedsScreen from '../screens/FeedsScreen';
import FamilyTreeScreen from '../screens/FamilyTreeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import HinduCalendarScreen from '../screens/HinduCalendarScreen';
import CreatePostScreen from '../screens/CreatePostScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import EventsScreen from '../screens/EventsScreen';
import SevasScreen from '../screens/SevasScreen';
import SavedPostsScreen from '../screens/SavedPostsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import FeedbackScreen from '../screens/FeedbackScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="HomeMain" 
      component={HomeScreen} 
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="Events" 
      component={EventsScreen}
      options={{ title: 'Temple Events' }}
    />
    <Stack.Screen 
      name="Sevas" 
      component={SevasScreen}
      options={{ title: 'Available Sevas' }}
    />
  </Stack.Navigator>
);

const SadhanaStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="SadhanaMain" 
      component={SadhanaScreen} 
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="HinduCalendar" 
      component={HinduCalendarScreen}
      options={{ title: 'Hindu Calendar & Muhurtas' }}
    />
  </Stack.Navigator>
);

const FeedsStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="FeedsMain" 
      component={FeedsScreen} 
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="CreatePost" 
      component={CreatePostScreen}
      options={{ title: 'Create Post' }}
    />
    <Stack.Screen 
      name="PostDetail" 
      component={PostDetailScreen}
      options={{ title: 'Post' }}
    />
  </Stack.Navigator>
);

const FamilyTreeStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="FamilyTreeMain" 
      component={FamilyTreeScreen} 
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const SettingsStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="SettingsMain" 
      component={SettingsScreen} 
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="Profile" 
      component={ProfileScreen}
      options={{ title: 'My Profile' }}
    />
    <Stack.Screen 
      name="Events" 
      component={EventsScreen}
      options={{ title: 'My Events' }}
    />
    <Stack.Screen 
      name="Sevas" 
      component={SevasScreen}
      options={{ title: 'My Sevas' }}
    />
    <Stack.Screen 
      name="SavedPosts" 
      component={SavedPostsScreen}
      options={{ title: 'Saved Posts' }}
    />
    <Stack.Screen 
      name="Notifications" 
      component={NotificationsScreen}
      options={{ title: 'Notifications' }}
    />
    <Stack.Screen 
      name="Feedback" 
      component={FeedbackScreen}
      options={{ title: 'Feedback' }}
    />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Sadhana':
              iconName = focused ? 'meditation' : 'meditation';
              break;
            case 'Feeds':
              iconName = focused ? 'post' : 'post-outline';
              break;
            case 'FamilyTree':
              iconName = focused ? 'account-tree' : 'account-tree-outline';
              break;
            case 'Settings':
              iconName = focused ? 'cog' : 'cog-outline';
              break;
            default:
              iconName = 'circle';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#8B4513',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#FFF8DC',
          borderTopColor: '#DAA520',
          borderTopWidth: 1,
        },
        headerStyle: {
          backgroundColor: '#8B4513',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{ title: 'Home' }}
      />
      <Tab.Screen 
        name="Sadhana" 
        component={SadhanaStack}
        options={{ title: 'Sadhana' }}
      />
      <Tab.Screen 
        name="Feeds" 
        component={FeedsStack}
        options={{ title: 'Community' }}
      />
      <Tab.Screen 
        name="FamilyTree" 
        component={FamilyTreeStack}
        options={{ title: 'Family Tree' }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsStack}
        options={{ title: 'Settings' }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
