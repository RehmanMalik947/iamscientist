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
import { useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { enquiryAPI } from '../../services/ApiService';
import Toast from 'react-native-toast-message';

type Props = NativeStackScreenProps<RootStackParamList, 'Registration'>;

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

const RegistrationScreen = ({ route }: Props) => {
  const navigation = useNavigation<any>();
  const courseTitle = route.params?.courseTitle || '';

  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    if (!formData.studentName || !formData.phone || !formData.email) {
      Toast.show({
        type: 'error',
        text1: 'Missing Fields',
        text2: 'Name, Phone and Email are required.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        studentName: formData.studentName,
        fathersName: formData.fatherName,
        phoneNo: formData.phone,
        email: formData.email,
        message: formData.message,
        course: courseTitle || 'General Interest',
      };

      const res = await enquiryAPI.create(payload);

      if (res.status === 200) {
        Toast.show({
          type: 'success',
          text1: 'Registration Successful',
          text2: 'We will contact you shortly!',
        });
        setTimeout(() => navigation.navigate('Main'), 2000);
      }
    } catch (err: any) {
      console.log('Enquiry Error:', err);
      Toast.show({
        type: 'error',
        text1: 'Registration Failed',
        text2: err.response?.data?.message || 'Try again later.',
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
              <Text style={styles.mainTitle}>
                {courseTitle
                  ? `Enroll for ${courseTitle}`
                  : 'Register As Student'}
              </Text>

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
                    { backgroundColor: isLoading ? '#8C8787' : '#C407B9' },
                  ]}
                >
                  <Text style={styles.submitBtnText}>
                    {isLoading ? 'Processing...' : 'Submit'}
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
    backgroundColor: '#120232E6', // Semi-opaque dark purple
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
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default RegistrationScreen;
