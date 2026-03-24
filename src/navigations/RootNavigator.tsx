import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import AuthNavigator from './AuthNavigator';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import MainTabNavigator from './MainTabNavigator';
import AIDumpsScreen from '../screens/Main/AIDumpsScreen';
import AICourseScreen from '../screens/Main/AICourseScreen';
import AIContestDetailsScreen1 from '../screens/Main/AIContestDetailsScreen1';
import AIContestDetailsScreen2 from '../screens/Main/AIContestDetailsScreen2';
import AIContestRegistrationSelectionScreen from '../screens/Main/AIContestRegistrationSelectionScreen';
import RegistrationSelectionScreen from '../screens/Main/RegistrationSelectionScreen';
import StudentRegistrationScreen from '../screens/Main/StudentRegistrationScreen';
import OrganizationRegistrationScreen from '../screens/Main/OrganizationRegistrationScreen';
import ContestStudentRegistrationScreen from '../screens/Main/ContestStudentRegistrationScreen';
import ContestOrganizationRegistrationScreen from '../screens/Main/ContestOrganizationRegistrationScreen';
import TagGeneratorScreen from '../screens/Main/TagGeneratorScreen';
import BlogTitleGeneratorScreen from '../screens/Main/BlogTitleGeneratorScreen';
import TextRephraseScreen from '../screens/Main/TextRephraseScreen';
import CoverLetterGeneratorScreen from '../screens/Main/CoverLetterGeneratorScreen';
import BusinessNameGeneratorScreen from '../screens/Main/BusinessNameGeneratorScreen';
import ProblemAgitateSolutionGeneratorScreen from '../screens/Main/ProblemAgitateSolutionGeneratorScreen';
import VideoTitleGeneratorScreen from '../screens/Main/VideoTitleGeneratorScreen';
import TextWebScrapperScreen from '../screens/Main/TextWebScrapperScreen';
import HelpDeskScreen from '../screens/Main/HelpDeskScreen';
import TestPageScreen from '../screens/Main/TestPageScreen';
import FreeCourseDetailScreen from '../screens/Main/FreeCourseDetailScreen';
import RegistrationScreen from '../screens/Main/RegistrationScreen';
import CourseLessonScreen from '../screens/Main/CourseLessonScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#100228',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#C407B9" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={isAuthenticated ? 'Main' : 'Auth'}
    >
      {/* Auth / Public Screens */}
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen
        name="Registration"
        component={RegistrationSelectionScreen}
      />
      <Stack.Screen
        name="StudentRegistration"
        component={StudentRegistrationScreen}
      />
      <Stack.Screen
        name="OrganizationRegistration"
        component={OrganizationRegistrationScreen}
      />
      <Stack.Screen
        name="ContestStudentRegistration"
        component={ContestStudentRegistrationScreen}
      />
      <Stack.Screen
        name="ContestOrganizationRegistration"
        component={ContestOrganizationRegistrationScreen}
      />
      <Stack.Screen name="TestPage" component={TestPageScreen} />

      {/* Main App Screens */}
      <Stack.Screen name="Main" component={MainTabNavigator} />
      <Stack.Screen name="AIDumps" component={AIDumpsScreen} />
      <Stack.Screen name="AICourseRegistration" component={AICourseScreen} />
      <Stack.Screen
        name="AIContestDetails1"
        component={AIContestDetailsScreen1}
      />
      <Stack.Screen
        name="AIContestDetails2"
        component={AIContestDetailsScreen2}
      />
      <Stack.Screen
        name="AIContestRegistrationSelection"
        component={AIContestRegistrationSelectionScreen}
      />
      <Stack.Screen name="TagGenerator" component={TagGeneratorScreen} />
      <Stack.Screen
        name="BlogTitleGenerator"
        component={BlogTitleGeneratorScreen}
      />
      <Stack.Screen name="TextRephrase" component={TextRephraseScreen} />
      <Stack.Screen
        name="CoverLetterGenerator"
        component={CoverLetterGeneratorScreen}
      />
      <Stack.Screen
        name="BusinessNameGenerator"
        component={BusinessNameGeneratorScreen}
      />
      <Stack.Screen
        name="ProblemAgitateSolutionGenerator"
        component={ProblemAgitateSolutionGeneratorScreen}
      />
      <Stack.Screen
        name="VideoTitleGenerator"
        component={VideoTitleGeneratorScreen}
      />
      <Stack.Screen name="TextWebScrapper" component={TextWebScrapperScreen} />
      <Stack.Screen name="HelpDesk" component={HelpDeskScreen} />
      <Stack.Screen
        name="FreeCourseDetail"
        component={FreeCourseDetailScreen}
      />
      <Stack.Screen name="EnquiryForm" component={RegistrationScreen} />
      <Stack.Screen name="CourseLesson" component={CourseLessonScreen} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
