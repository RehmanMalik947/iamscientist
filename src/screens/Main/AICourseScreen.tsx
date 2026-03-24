import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { RootNavigationProp } from '../../types/navigation';
import {
  LogoIcon,
  ClockIcon,
  StudentsIcon,
  LessonsIcon,
  CrownIcon,
} from '../../assets/icons/Icons';

const { width } = Dimensions.get('window');

const AICourseScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const courses = [
    {
      id: 1,
      title: 'Basics of Artificial Intelligence',
      duration: '4 Months',
      students: '55 Students',
      lessons: '56 Lessons',
      image: require('../../assets/images/Basics of Artificial Intelligence.png'),
      isPaid: true,
    },
    {
      id: 2,
      title: 'Machine Learning for Beginners',
      duration: '3 Months',
      students: '35 Students',
      lessons: '53 Lessons',
      image: require('../../assets/images/Machine Learning for Beginners.png'),
      isPaid: true,
    },
    {
      id: 3,
      title: 'Advance Deep Learning',
      duration: '3 Months',
      students: '35 Students',
      lessons: '53 Lessons',
      image: require('../../assets/images/Advance Deep Learning.png'),
      isPaid: true,
    },
    {
      id: 4,
      title: "Quarky Creator's Kit Course",
      duration: '4 Months',
      students: '78 Students',
      lessons: '40 Lessons',
      image: require('../../assets/images/Quark.png'),
      isPaid: false,
    },
    {
      id: 5,
      title: 'Introduction to Programming',
      duration: '2 Months',
      students: '120 Students',
      lessons: '30 Lessons',
      image: require('../../assets/images/programming.png'),
      isPaid: false,
    },
    {
      id: 6,
      title: 'Introduction to Python',
      duration: '3 Months',
      students: '110 Students',
      lessons: '35 Lessons',
      image: require('../../assets/images/python.png'),
      isPaid: false,
    },
  ];

  const handleCoursePress = (course: any) => {
    if (course.isPaid) {
      navigation.navigate('EnquiryForm', { courseTitle: course.title });
    } else {
      navigation.navigate('FreeCourseDetail', { title: course.title });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <LinearGradient
        colors={['#100228', '#1D013C', '#280252']}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <LogoIcon width={140} height={140} />
            <Text style={styles.headerTitle}>Discover Your Perfect Course</Text>
          </View>

          {/* Course List */}
          <View style={styles.courseGrid}>
            {courses.map(course => (
              <LinearGradient
                key={course.id}
                colors={['#018BE4', '#AD67DE', '#018BE4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.courseCardBorder}
              >
                <View style={styles.courseCard}>
                  <Image source={course.image} style={styles.courseImage} />
                  {course.isPaid ? (
                    <View style={styles.crownBadge}>
                      <CrownIcon size={16} />
                    </View>
                  ) : (
                    <View style={styles.freeBadge}>
                      <Text style={styles.freeBadgeText}>Free</Text>
                    </View>
                  )}
                  <View style={styles.courseInfo}>
                    <Text style={styles.courseTitle}>{course.title}</Text>

                    <View style={styles.statsContainer}>
                      <View style={styles.statItem}>
                        <ClockIcon size={14} color="#FFFFFF" />
                        <Text style={styles.statText}>{course.duration}</Text>
                      </View>
                      <View style={styles.statItem}>
                        <StudentsIcon size={14} color="#FFFFFF" />
                        <Text style={styles.statText}>{course.students}</Text>
                      </View>
                      <View style={styles.statItem}>
                        <LessonsIcon size={14} color="#FFFFFF" />
                        <Text style={styles.statText}>{course.lessons}</Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => handleCoursePress(course)}
                      style={styles.registerBtnContainer}
                    >
                      <View
                        style={[
                          styles.registerBtn,
                          { backgroundColor: '#C407B9' },
                        ]}
                      >
                        <Text style={styles.registerBtnText}>
                          {course.isPaid ? 'Register Now' : 'Start Now'}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </LinearGradient>
            ))}
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100228',
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 24,
    color: 'white',
    fontFamily: 'serif', // closest to the elegant serif font in design
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  courseCardBorder: {
    width: (width - 60) / 2,
    borderRadius: 15,
    padding: 1.5,
    marginBottom: 15,
  },
  courseCard: {
    backgroundColor: '#0F173B',
    borderRadius: 14,
    overflow: 'hidden',
  },
  courseImage: {
    width: '100%',
    height: 90,
    resizeMode: 'cover',
  },
  crownBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 12,
    padding: 4,
  },
  freeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#018BE4',
    borderRadius: 10,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  freeBadgeText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
  courseInfo: {
    padding: 8,
  },
  courseTitle: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 5,
    height: 30,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    width: '100%',
  },
  statText: {
    color: 'white',
    fontSize: 8,
    marginLeft: 5,
  },
  registerBtnContainer: {
    width: '100%',
    alignItems: 'center',
  },
  registerBtn: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
    width: '85%',
    alignItems: 'center',
  },
  registerBtnText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
});

export default AICourseScreen;
