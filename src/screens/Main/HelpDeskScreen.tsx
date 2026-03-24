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
import Toast from 'react-native-toast-message';
import { helpAPI } from '../../services/ApiService';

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

const HelpDeskScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.message ||
      !formData.phone
    ) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please fill out all fields.',
      });
      return;
    }
    try {
      setIsLoading(true);
      const res = await helpAPI.submit({
        Name: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
      });
      if (res.status === 201 || res.status === 200) {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Your help request has been submitted.',
        });
        setFormData({ name: '', phone: '', email: '', message: '' });
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Submission Failed',
        text2: error?.response?.data?.message || 'Something went wrong.',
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
              <Text style={styles.mainTitle}>I Am scientist Help Desk</Text>

              <GradientInput
                label="Name"
                value={formData.name}
                onChangeText={(text: string) => handleInputChange('name', text)}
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

              <Text style={styles.footerText}>
                If you have any queries feel free to contact us.
              </Text>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.submitBtnContainer}
                onPress={handleSubmit}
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
    backgroundColor: 'rgba(18, 2, 50, 0.9)',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  subTitle: {
    fontSize: 20,
    color: '#B264C3',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  mainTitle: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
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
    padding: 1.2,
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
    height: 120,
    textAlignVertical: 'top',
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  submitBtnContainer: {
    marginTop: 10,
    width: '100%',
  },
  submitBtn: {
    borderRadius: 15,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
});

export default HelpDeskScreen;
