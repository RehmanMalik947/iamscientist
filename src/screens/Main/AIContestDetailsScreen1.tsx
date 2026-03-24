import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { RootNavigationProp } from '../../types/navigation';
import { LogoIcon, ForwardIcon } from '../../assets/icons/Icons';

const { width } = Dimensions.get('window');

const AIContestDetailsScreen1 = () => {
  const navigation = useNavigation<RootNavigationProp>();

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
            <LogoIcon width={120} height={120} />
          </View>

          {/* Engagement Section */}
          <View style={styles.sectionCentered}>
            <Text style={styles.engagementTitle}>
              <Text style={styles.pinkText}>Engagement</Text>
              {'\n'}
              <Text style={styles.whiteText}>
                with Educational Institutions
              </Text>
            </Text>
            <Text style={styles.descriptionText}>
              IamScientist partners with educational institutions to bring AI
              education into curricula, inspiring students nationwide. Our AI
              scientists conduct school visits, sharing real-world applications,
              while hologram tech connects students with global experts for an
              immersive learning experience.
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity activeOpacity={0.8}>
                <View
                  style={[styles.actionButton, { backgroundColor: '#C407B9' }]}
                >
                  <Text style={styles.actionButtonText}>
                    Use Of Hologram Technology
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.8}>
                <View
                  style={[styles.actionButton, { backgroundColor: '#C407B9' }]}
                >
                  <Text style={styles.actionButtonText}>
                    AI Scientist Vists
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Programs Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Programs And Opportunities</Text>

            <View style={styles.subSection}>
              <Text style={styles.subHeading}>AI and ML Courses</Text>
              <Text style={styles.subDescription}>
                AI and Machine Learning courses for grades 3-12, ensuring a
                comprehensive understanding of modern technologies.
              </Text>
            </View>

            <View style={styles.subSection}>
              <Text style={styles.subHeading}>AI Contest</Text>
              <Text style={styles.subDescription}>
                Engaging AI contests that reward top students with prizes,
                scholarships, and national recognition.
              </Text>
            </View>
          </View>

          {/* Grading Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Grading Structure</Text>
            <Text style={styles.gradingSubText}>
              AI Fundamentals & basic programming
            </Text>

            <View style={styles.gradeRow}>
              <TouchableOpacity style={styles.gradeButtonContainer}>
                <View
                  style={[styles.gradeButton, { backgroundColor: '#C407B9' }]}
                >
                  <Text style={styles.gradeButtonText}>Grade 3-4</Text>
                </View>
              </TouchableOpacity>
              <Text style={styles.gradeDescription}>
                AI Fundamentals & basic programming
              </Text>
            </View>

            <View style={styles.gradeRow}>
              <TouchableOpacity style={styles.gradeButtonContainer}>
                <View
                  style={[styles.gradeButton, { backgroundColor: '#C407B9' }]}
                >
                  <Text style={styles.gradeButtonText}>Grade 5-6</Text>
                </View>
              </TouchableOpacity>
              <Text style={styles.gradeDescription}>
                Basic AI applications & programming
              </Text>
            </View>

            <View style={styles.gradeRow}>
              <TouchableOpacity style={styles.gradeButtonContainer}>
                <View
                  style={[styles.gradeButton, { backgroundColor: '#C407B9' }]}
                >
                  <Text style={styles.gradeButtonText}>Grade 7-8</Text>
                </View>
              </TouchableOpacity>
              <Text style={styles.gradeDescription}>
                Basic Machine Learning & AI techniques
              </Text>
            </View>
          </View>

          {/* Footer Arrow */}
          <TouchableOpacity
            style={styles.footerArrow}
            onPress={() => navigation.navigate('AIContestDetails2')}
          >
            <ForwardIcon size={35} color="white" />
          </TouchableOpacity>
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
    paddingHorizontal: 25,
    paddingBottom: 60,
  },
  header: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 0,
  },
  sectionCentered: {
    alignItems: 'center',
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  engagementTitle: {
    fontSize: 24,
    textAlign: 'center',
    fontFamily: 'serif',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  pinkText: {
    color: '#E01CF4',
    fontSize: 28,
  },
  whiteText: {
    color: 'white',
  },
  descriptionText: {
    color: 'white',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    opacity: 0.9,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  actionButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    width: (width - 70) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionTitle: {
    color: '#E01CF4',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subSection: {
    marginBottom: 20,
  },
  subHeading: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subDescription: {
    color: 'white',
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.8,
  },
  gradingSubText: {
    color: 'white',
    fontSize: 13,
    marginBottom: 20,
    opacity: 0.8,
  },
  gradeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  gradeButtonContainer: {
    width: 100,
    marginRight: 15,
  },
  gradeButton: {
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  gradeButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  gradeDescription: {
    color: 'white',
    fontSize: 13,
    flex: 1,
    fontWeight: '500',
  },
  footerArrow: {
    alignSelf: 'flex-end',
    marginTop: 20,
  },
});

export default AIContestDetailsScreen1;
