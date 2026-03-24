import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../types/navigation';
import {
  HomeIcon,
  SearchIcon,
  ProfileIcon,
  DownloadIcon,
  ToolIcon,
  CourseIcon,
  ChatIcon,
} from '../assets/icons/Icons';
import React from 'react';
import { COLORS } from '../constants/theme';
import HomeScreen from '../screens/Main/HomeScreen';
import SearchScreen from '../screens/Main/SearchScreen';
import ProfileScreen from '../screens/Main/ProfileScreen';
import DownloadScreen from '../screens/Main/DownloadScreen';
import ToolsScreen from '../screens/Main/ToolsScreen';
import AICourseScreen from '../screens/Main/AICourseScreen';
import AIDumpsScreen from '../screens/Main/AIDumpsScreen';
import ChatbotScreen from '../screens/Main/ChatbotScreen';

const Tabs = createBottomTabNavigator<MainTabParamList>();
``;

const MainTabNavigator = () => {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#100228',
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: COLORS.Secondary,
        tabBarInactiveTintColor: '#8C8787',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => <HomeIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="Courses"
        component={AICourseScreen}
        options={{
          tabBarIcon: ({ color }) => <CourseIcon color={color} size={20} />,
        }}
      />
      {/* <Tabs.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ color }) => <SearchIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => <ProfileIcon color={color} size={20} />,
        }}
      /> */}
      <Tabs.Screen
        name="Downloads"
        component={AIDumpsScreen}
        options={{
          tabBarIcon: ({ color }) => <DownloadIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="Chatbot"
        component={ChatbotScreen}
        options={{
          tabBarIcon: ({ color }) => <ChatIcon color={color} size={20} />,
        }}
      />
      <Tabs.Screen
        name="Tools"
        component={ToolsScreen}
        options={{
          tabBarIcon: ({ color }) => <ToolIcon color={color} size={20} />,
        }}
      />
    </Tabs.Navigator>
  );
};
export default MainTabNavigator;
