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
import { authAPI } from '../../services/ApiService';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import { RootNavigationProp } from '../../types/navigation';

const GradientInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
  numberOfLines,
  style,
  secureTextEntry,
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
          secureTextEntry={secureTextEntry}
          maxLength={maxLength}
        />
      </View>
    </LinearGradient>
  </View>
);

const StudentRegistrationScreen = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<RootNavigationProp>();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    if (
      !formData.studentName ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Name, email, phone, and password are required.',
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Passwords do not match.',
      });
      return;
    }

    if (formData.password.length < 6) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Password must be at least 6 characters long.',
      });
      return;
    }

    try {
      setIsLoading(true);
      const res = await authAPI.register({
        name: formData.studentName,
        email: formData.email.toLowerCase().trim(),
        password: formData.password,
        phone: formData.phone,
        mobile: formData.phone, // Passing to mobile per your backend logs
        role: 'student',
        referral: '',
      });

      if (res.status === 201) {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Student registration complete!',
        });

        // Reset form or navigate
        setFormData({
          studentName: '',
          fatherName: '',
          phone: '',
          email: '',
          password: '',
          confirmPassword: '',
          message: '',
        });

        // Let's assume you want to redirect them to login page
        navigation.navigate('TestPage'); // The page with the Login form
      }
    } catch (error: any) {
      console.log(
        'Registration Error:',
        error?.response?.data || error.message,
      );
      Toast.show({
        type: 'error',
        text1: 'Registration Failed',
        text2:
          error?.response?.data?.message || 'Please check your connection.',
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
              <Text style={styles.subTitle}>Get Started now</Text>
              <Text style={styles.mainTitle}>Register As Student</Text>

              <GradientInput
                label="Student Name"
                value={formData.studentName}
                onChangeText={(text: string) =>
                  handleInputChange('studentName', text)
                }
              />

              <GradientInput
                label="Father Name"
                value={formData.fatherName}
                onChangeText={(text: string) =>
                  handleInputChange('fatherName', text)
                }
              />

              <GradientInput
                label="Ph No. / Whats App No."
                value={formData.phone}
                keyboardType="phone-pad"
                maxLength={11}
                onChangeText={(text: string) =>
                  handleInputChange('phone', text.replace(/[^0-9]/g, ''))
                }
              />

              <GradientInput
                label="Email"
                value={formData.email}
                keyboardType="email-address"
                onChangeText={(text: string) =>
                  handleInputChange('email', text)
                }
              />

              <GradientInput
                label="Password"
                value={formData.password}
                secureTextEntry={true}
                onChangeText={(text: string) =>
                  handleInputChange('password', text)
                }
              />

              <GradientInput
                label="Confirm Password"
                value={formData.confirmPassword}
                secureTextEntry={true}
                onChangeText={(text: string) =>
                  handleInputChange('confirmPassword', text)
                }
              />

              <GradientInput
                label="Message"
                value={formData.message}
                multiline
                numberOfLines={4}
                style={styles.textArea}
                onChangeText={(text: string) =>
                  handleInputChange('message', text)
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
                    {isLoading ? 'Loading...' : 'Submit'}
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
  textArea: {
    height: 80,
    textAlignVertical: 'top',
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

export default StudentRegistrationScreen;
