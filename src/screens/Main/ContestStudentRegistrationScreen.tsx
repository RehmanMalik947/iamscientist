import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { LogoIcon } from '../../assets/icons/Icons';
import { COLORS } from '../../constants/theme';
import { contestAPI } from '../../services/ApiService';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import { RootNavigationProp } from '../../types/navigation';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GradientInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
  numberOfLines,
  style,
  maxLength,
}: any) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <LinearGradient
      colors={['#2E98FC', '#E01CF4']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradientBorderWrap}
    >
      <View style={styles.inputBackground}>
        <TextInput
          style={[styles.input, style]}
          placeholder={placeholder}
          placeholderTextColor="#8C8787"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          autoCapitalize={
            keyboardType === 'email-address' ? 'none' : 'sentences'
          }
          maxLength={maxLength}
        />
      </View>
    </LinearGradient>
  </View>
);

const ContestStudentRegistrationScreen = () => {
  const [formData, setFormData] = useState({
    student_name: '',
    classs: '',
    email: '',
    dob: '',
    city: '',
    district: '',
    parent_name: '',
    parent_email: '',
    parent_phone: '',
    parent_dob: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<RootNavigationProp>();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    if (!formData.student_name || !formData.classs || !formData.dob) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Student Name, Class, and DOB are required fields.',
      });
      return;
    }

    try {
      setIsLoading(true);
      // Grab user ID from AsyncStorage since we must attach who is doing the registration
      const userDataString = await AsyncStorage.getItem('userData');
      if (!userDataString) {
        Toast.show({
          type: 'error',
          text1: 'Not logged in',
          text2: 'Please log in to register',
        });
        navigation.navigate('TestPage');
        return;
      }
      const user = JSON.parse(userDataString);

      const payload = {
        ...formData,
        userId: user.id,
      };

      const res = await contestAPI.registerSingle(payload);

      if (res.status === 200) {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Successfully registered for the contest!',
        });

        navigation.navigate('Main' as any);
      }
    } catch (error: any) {
      console.log(
        'Contest Registration Error:',
        error?.response?.data || error.message,
      );
      Toast.show({
        type: 'error',
        text1: 'Registration Failed',
        text2:
          error?.response?.data?.message ||
          'Please check your connection and fields.',
      });
    } finally {
      setIsLoading(false);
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
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Logo */}
            <View style={styles.header}>
              <LogoIcon width={120} height={120} />
            </View>

            {/* Form Container */}
            <View style={styles.formWrapper}>
              <Text style={styles.subTitle}>Contest Entry</Text>
              <Text style={styles.mainTitle}>Register Student for Contest</Text>

              <GradientInput
                label="Student Name"
                value={formData.student_name}
                onChangeText={(text: string) =>
                  handleInputChange('student_name', text)
                }
              />

              <GradientInput
                label="Class (e.g. 5)"
                value={formData.classs}
                onChangeText={(text: string) =>
                  handleInputChange('classs', text)
                }
              />

              <GradientInput
                label="Student Date of Birth (YYYY-MM-DD)"
                value={formData.dob}
                onChangeText={(text: string) => handleInputChange('dob', text)}
              />

              <GradientInput
                label="Student Email Address"
                value={formData.email}
                keyboardType="email-address"
                onChangeText={(text: string) =>
                  handleInputChange('email', text)
                }
              />

              <GradientInput
                label="City"
                value={formData.city}
                onChangeText={(text: string) => handleInputChange('city', text)}
              />

              <GradientInput
                label="District"
                value={formData.district}
                onChangeText={(text: string) =>
                  handleInputChange('district', text)
                }
              />

              <GradientInput
                label="Parent Name"
                value={formData.parent_name}
                onChangeText={(text: string) =>
                  handleInputChange('parent_name', text)
                }
              />

              <GradientInput
                label="Parent Email Address"
                value={formData.parent_email}
                keyboardType="email-address"
                onChangeText={(text: string) =>
                  handleInputChange('parent_email', text)
                }
              />

              <GradientInput
                label="Parent Phone No. / Whats App No."
                value={formData.parent_phone}
                keyboardType="phone-pad"
                maxLength={11}
                onChangeText={(text: string) =>
                  handleInputChange('parent_phone', text.replace(/[^0-9]/g, ''))
                }
              />

              <GradientInput
                label="Parent Date of Birth (YYYY-MM-DD)"
                value={formData.parent_dob}
                onChangeText={(text: string) =>
                  handleInputChange('parent_dob', text)
                }
              />

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.submitBtnContainer}
                onPress={handleRegister}
                disabled={isLoading}
              >
                <View
                  style={[
                    styles.submitBtn,
                    {
                      backgroundColor: isLoading
                        ? '#8C8787'
                        : COLORS.ButtonBackground || '#C407B9',
                    },
                  ]}
                >
                  <Text style={styles.submitBtnText}>
                    {isLoading ? 'Loading...' : 'Register Contest'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  header: {
    marginTop: 10,
    marginBottom: 0,
  },
  formWrapper: {
    width: '100%',
    backgroundColor: 'rgba(18, 2, 50, 0.9)', // Semi-opaque dark purple
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  subTitle: {
    fontSize: 20,
    color: '#B067C1',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  mainTitle: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 14,
    width: '100%',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    marginLeft: 2,
  },
  gradientBorderWrap: {
    borderRadius: 10,
    padding: 1.2, // 1px solid border equivalent
  },
  inputBackground: {
    backgroundColor: '#0D012B',
    borderRadius: 9,
    overflow: 'hidden',
  },
  input: {
    color: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    minHeight: 40,
  },
  submitBtnContainer: {
    marginTop: 10,
    width: '100%',
  },
  submitBtn: {
    borderRadius: 15, // Re-matched to 15 based on previous edit in selection screen
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 22, // Size from selection screen
    fontWeight: '700',
  },
});

export default ContestStudentRegistrationScreen;
