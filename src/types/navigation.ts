import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp, NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  SplashScreen: undefined;
  WelcomeScreen: undefined;
  Login: undefined;
  AICourseRegistration: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Courses: undefined;
  Search: undefined;
  Downloads: undefined;
  Tools: undefined;
  Chatbot: undefined;
};

export type RootStackParamList = {
    Auth: undefined;
    Main: NavigatorScreenParams<MainTabParamList>;
    AIDumps: undefined;
    AICourseRegistration: undefined;
    AIContestDetails1: undefined;
    AIContestDetails2: undefined;
    AIContestRegistrationSelection: undefined;
    Registration: { courseTitle?: string };
    StudentRegistration: undefined;
    OrganizationRegistration: undefined;
    ContestStudentRegistration: undefined;
    ContestOrganizationRegistration: undefined;
    TagGenerator: undefined;
    BlogTitleGenerator: undefined;
    TextRephrase: undefined;
    CoverLetterGenerator: undefined;
    BusinessNameGenerator: undefined;
    ProblemAgitateSolutionGenerator: undefined;
    VideoTitleGenerator: undefined;
    TextWebScrapper: undefined;
    HelpDesk: undefined;
    TestPage: undefined;
    Courses: undefined;
    EnquiryForm: { courseTitle?: string };
    FreeCourseDetail: { title?: string };
    CourseLesson: { lessonTitle: string; courseTitle: string };
};

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export type AuthNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<AuthStackParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;
