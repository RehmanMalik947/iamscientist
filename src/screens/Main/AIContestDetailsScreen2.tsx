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
import { ForwardIcon, MedalIcon } from '../../assets/icons/Icons';

const { width } = Dimensions.get('window');

const AIContestDetailsScreen2 = () => {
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
          {/* Grade Structure (Continued) */}
          <View style={styles.section}>
            <View style={styles.gradeRow}>
              <TouchableOpacity style={styles.gradeButtonContainer}>
                <View
                  style={[styles.gradeButton, { backgroundColor: '#C407B9' }]}
                >
                  <Text style={styles.gradeButtonText}>Grade 9-10</Text>
                </View>
              </TouchableOpacity>
              <Text style={styles.gradeDescription}>
                Advance AI & ML applications, & projects
              </Text>
            </View>

            <View style={styles.gradeRow}>
              <TouchableOpacity style={styles.gradeButtonContainer}>
                <View
                  style={[styles.gradeButton, { backgroundColor: '#C407B9' }]}
                >
                  <Text style={styles.gradeButtonText}>Grade 11-12</Text>
                </View>
              </TouchableOpacity>
              <Text style={styles.gradeDescription}>
                Advanced AI, ML & Deep Learning projects
              </Text>
            </View>
          </View>

          {/* Contest Format Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contest Format</Text>
            <Text style={styles.whiteBoldText}>Duration: 60 minutes.</Text>
            <Text style={[styles.whiteBoldText, styles.mt15]}>
              Contest Format
            </Text>

            <View style={styles.formatDetails}>
              <Text style={styles.pinkSubText}>
                20 Multiple Choice Questions (MCQs):
              </Text>
              <Text style={styles.pinkSubText}>
                2 points each, totaling 40 points.
              </Text>

              <Text style={[styles.pinkSubText, styles.mt15]}>
                5 Open-Ended Questions:
              </Text>
              <Text style={styles.pinkSubText}>
                3 points each, totaling 15 points.
              </Text>
            </View>

            <View
              style={[
                styles.totalPointsBtn,
                {
                  backgroundColor: '#C407B9',
                  borderRadius: 8,
                  paddingVertical: 10,
                  alignItems: 'center',
                },
              ]}
            >
              <Text style={styles.totalPointsText}>
                Total Points: 55 Points
              </Text>
            </View>
          </View>

          {/* Prizes & Awards Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Prizes & Awards</Text>

            <View style={styles.prizesContainer}>
              <View style={styles.prizeItemMain}>
                <MedalIcon size={60} />
                <View style={styles.prizeLabels}>
                  <View style={[styles.prizeBadge, styles.goldBadge]}>
                    <Text style={styles.prizeBadgeText}>Gold Medals</Text>
                  </View>
                  <View
                    style={[
                      styles.prizeBadge,
                      { backgroundColor: '#2196F3', marginTop: 5 },
                    ]}
                  >
                    <Text style={styles.prizeBadgeText}>For A Grades</Text>
                  </View>
                </View>
              </View>

              <View style={styles.prizeItemMain}>
                <MedalIcon size={60} color="#C0C0C0" />
                <View style={styles.prizeLabels}>
                  <View style={[styles.prizeBadge, styles.silverBadge]}>
                    <Text style={styles.prizeBadgeText}>Silver Medals</Text>
                  </View>
                  <View
                    style={[
                      styles.prizeBadge,
                      { backgroundColor: '#2196F3', marginTop: 5 },
                    ]}
                  >
                    <Text style={styles.prizeBadgeText}>For A Grades</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.bottomPrizesRow}>
              <View style={styles.prizeCol}>
                <View style={[styles.smallPrizeBadge, styles.bronzeBadge]}>
                  <Text style={styles.prizeBadgeSmallText}>Bronze Medals</Text>
                </View>
                <View
                  style={[
                    styles.smallPrizeBadge,
                    { backgroundColor: '#2196F3', marginTop: 5 },
                  ]}
                >
                  <Text style={styles.prizeBadgeSmallText}>For A Grades</Text>
                </View>
              </View>

              <View style={styles.prizeCol}>
                <View style={[styles.smallPrizeBadge, styles.certBadge]}>
                  <Text style={styles.prizeBadgeSmallText}>Certificates</Text>
                </View>
                <View
                  style={[
                    styles.smallPrizeBadge,
                    { backgroundColor: '#2196F3', marginTop: 5 },
                  ]}
                >
                  <Text style={styles.prizeBadgeSmallText}>For A Grades</Text>
                </View>
              </View>

              <View style={styles.prizeCol}>
                <View style={[styles.smallPrizeBadge, styles.freeBadge]}>
                  <Text style={styles.prizeBadgeSmallText}>Free Courses</Text>
                </View>
                <View
                  style={[
                    styles.smallPrizeBadge,
                    { backgroundColor: '#2196F3', marginTop: 5 },
                  ]}
                >
                  <Text style={styles.prizeBadgeSmallText}>For A Grades</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Footer Arrow */}
          <TouchableOpacity
            style={styles.footerArrow}
            onPress={() =>
              navigation.navigate('AIContestRegistrationSelection')
            }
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
    paddingTop: 20,
  },
  section: {
    marginBottom: 40,
  },
  sectionTitle: {
    color: '#E01CF4',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    fontFamily: 'serif',
  },
  gradeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  gradeButtonContainer: {
    width: 110,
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
  whiteBoldText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  formatDetails: {
    marginTop: 15,
  },
  pinkSubText: {
    color: '#E01CF4',
    fontSize: 14,
    fontWeight: '600',
  },
  totalPointsBtn: {
    marginTop: 20,
    width: 200,
  },
  pointsGradient: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  totalPointsText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  prizesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  prizeItemMain: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  prizeLabels: {
    marginLeft: 10,
    flex: 1,
  },
  prizeBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  prizeBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bottomPrizesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  prizeCol: {
    width: (width - 70) / 3,
  },
  smallPrizeBadge: {
    paddingVertical: 6,
    borderRadius: 5,
    alignItems: 'center',
  },
  prizeBadgeSmallText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
  footerArrow: {
    alignSelf: 'flex-end',
    marginTop: 30,
  },
  mt15: {
    marginTop: 15,
  },
  mt5: {
    marginTop: 5,
  },
  goldBadge: {
    backgroundColor: '#E01CF4',
  },
  silverBadge: {
    backgroundColor: '#AD67DE',
  },
  bronzeBadge: {
    backgroundColor: '#FBACB7',
  },
  blueBadge: {
    backgroundColor: '#2196F3',
  },
  certBadge: {
    backgroundColor: '#CDDC39',
  },
  freeBadge: {
    backgroundColor: '#FFC107',
  },
});

export default AIContestDetailsScreen2;
