import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { RootNavigationProp } from '../../types/navigation';
import { SettingIcon, SelectIcon } from '../../assets/icons/Icons';

const { width } = Dimensions.get('window');

const AIContestRegistrationSelectionScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [selectedType, setSelectedType] = useState<'student' | 'organization'>(
    'organization',
  );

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
        <View style={styles.content}>
          <TouchableOpacity style={styles.settingsBtn}>
            <SettingIcon size={30} color="white" />
          </TouchableOpacity>

          <Text style={styles.title}>
            Do You Want To Register As Student Or Organization?
          </Text>

          <View style={styles.selectionRow}>
            {/* Student Option */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setSelectedType('student')}
              style={[
                styles.selectionCard,
                selectedType === 'student' && styles.selectedCard,
              ]}
            >
              {selectedType === 'student' && (
                <View style={styles.checkPos}>
                  <View style={styles.checkCircle}>
                    <SelectIcon size={12} color="white" />
                  </View>
                </View>
              )}
              <View
                style={[
                  styles.cardInner,
                  selectedType === 'student' && styles.cardInnerSelected,
                ]}
              >
                <View style={[styles.iconCircle]}>
                  <Image
                    source={require('../../assets/images/student.png')}
                    style={styles.cardImage}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.cardLabel}>As Student</Text>
              </View>
            </TouchableOpacity>

            {/* Organization Option */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setSelectedType('organization')}
              style={[
                styles.selectionCard,
                selectedType === 'organization' && styles.selectedCard,
              ]}
            >
              {selectedType === 'organization' && (
                <View style={styles.checkPos}>
                  <View style={styles.checkCircle}>
                    <SelectIcon size={12} color="white" />
                  </View>
                </View>
              )}
              <View
                style={[
                  styles.cardInner,
                  selectedType === 'organization' && styles.cardInnerSelected,
                ]}
              >
                <View style={[styles.iconCircle]}>
                  <Image
                    source={require('../../assets/images/organization.png')}
                    style={styles.cardImage}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.cardLabel}>As An Organization</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.continueBtn}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate(
                selectedType === 'student'
                  ? 'ContestStudentRegistration'
                  : 'ContestOrganizationRegistration',
              )
            }
          >
            <View style={styles.continueSolidBtn}>
              <Text style={styles.continueText}>Continue</Text>
            </View>
          </TouchableOpacity>
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 40,
    alignItems: 'center',
  },
  settingsBtn: {
    alignSelf: 'flex-end',
    marginBottom: 40,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 60,
    lineHeight: 32,
    paddingHorizontal: 10,
  },
  selectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 60,
  },
  selectionCard: {
    width: (width - 70) / 2,
    aspectRatio: 0.85,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#1E1444', // More solid background as seen in mockup
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  selectedCard: {
    borderColor: '#018BE4',
    borderWidth: 2,
  },
  cardInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  cardInnerSelected: {
    backgroundColor: 'rgba(1, 139, 228, 0.2)',
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 0,
    overflow: 'hidden',
  },
  cardImage: {
    width: '60%',
    height: '60%',
  },
  cardLabel: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  checkPos: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 2,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#018BE4', // Blue background for circle
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  continueBtn: {
    width: '100%',
    marginTop: 'auto',
    marginBottom: 40,
  },
  continueSolidBtn: {
    backgroundColor: '#C407B9',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  continueText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default AIContestRegistrationSelectionScreen;
