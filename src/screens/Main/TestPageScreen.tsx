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
  Linking,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { LogoIcon } from '../../assets/icons/Icons';
import { RootNavigationProp } from '../../types/navigation';
import { authAPI, emailAPI } from '../../services/ApiService';
import Toast from 'react-native-toast-message';
import { useAuth } from '../../contexts/AuthContext';

const WhatsAppIcon = () => {
  const handleWhatsApp = async () => {
    const url = 'https://wa.me/923310001900';
    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'An error occurred while opening WhatsApp');
    }
  };

  return (
    <TouchableOpacity
      style={styles.whatsappFab}
      onPress={handleWhatsApp}
      activeOpacity={0.8}
    >
      {/* Placeholder for WhatsApp logo */}
      <Text style={styles.whatsappText}>W</Text>
    </TouchableOpacity>
  );
};

const TestPageScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState<'student' | 'organization'>('student');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { login } = useAuth();

  const handleOpenURL = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'An error occurred while opening the link: ' + url);
    }
  };

  const handleNewsletterSubscribe = async () => {
    if (!newsletterEmail) {
      return Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter your email address',
      });
    }

    if (!newsletterEmail.includes('@')) {
      return Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter a valid email address',
      });
    }

    try {
      setIsSubscribing(true);
      const res = await emailAPI.subscribe(
        newsletterEmail.trim().toLowerCase(),
      );
      if (res.status === 200) {
        Toast.show({
          type: 'success',
          text1: 'Subscribed!',
          text2: 'You have successfully subscribed to our newsletter.',
        });
        setNewsletterEmail('');
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Subscription Failed',
        text2:
          error?.response?.data || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubscribing(false);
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
        colors={['#100228', '#140330', '#1D013C']}
        style={styles.mainGradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Test Page</Text>
          <View style={styles.headerRight} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <LogoIcon width={180} height={180} />
          </View>

          <View style={styles.divider} />

          {/* Login Card */}
          <View style={styles.loginCard}>
            <View style={styles.loginHeader}>
              <Text style={styles.loginTitle}>
                IAS {role === 'student' ? 'Student' : 'Organization'} Login
              </Text>
            </View>

            <View style={styles.roleToggleContainer}>
              <TouchableOpacity
                style={[
                  styles.roleBtn,
                  role === 'student' && styles.roleBtnActive,
                ]}
                onPress={() => setRole('student')}
              >
                <Text
                  style={[
                    styles.roleBtnText,
                    role === 'student' && styles.roleBtnTextActive,
                  ]}
                >
                  Student
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.roleBtn,
                  role === 'organization' && styles.roleBtnActive,
                ]}
                onPress={() => setRole('organization')}
              >
                <Text
                  style={[
                    styles.roleBtnText,
                    role === 'organization' && styles.roleBtnTextActive,
                  ]}
                >
                  Organization
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.loginBody}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Username</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    placeholder="Enter Your Email"
                    placeholderTextColor="#8C8787"
                    style={styles.textInput}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    placeholder="Enter Password"
                    placeholderTextColor="#8C8787"
                    secureTextEntry={!showPassword}
                    style={styles.flexInput}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text style={styles.eyeIcon}>
                      {showPassword ? '👁️' : '👁️'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity style={styles.forgotPass}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.signInBtn,
                  isLoading && { backgroundColor: '#8C8787' },
                ]}
                disabled={isLoading}
                onPress={async () => {
                  if (!email || !password) {
                    return Toast.show({
                      type: 'error',
                      text1: 'Validation Error',
                      text2: 'Email and password required',
                    });
                  }
                  try {
                    setIsLoading(true);

                    const res = await authAPI.login({
                      email: email.trim().toLowerCase(),
                      password,
                      role: role,
                    });

                    if (res.status === 200 && res.data.user) {
                      await login(res.data.user);
                      Toast.show({
                        type: 'success',
                        text1: 'Login Successful',
                        text2: 'Welcome back!',
                      });
                      // Navigation to Main is now handled automatically by RootNavigator.
                    }
                  } catch (error: any) {
                    Toast.show({
                      type: 'error',
                      text1: 'Login Failed',
                      text2:
                        error?.response?.data?.message || 'Invalid credentials',
                    });
                  } finally {
                    setIsLoading(false);
                  }
                }}
              >
                <Text style={styles.signInText}>
                  {isLoading ? 'LOADING...' : 'SIGN IN'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Contact Support */}
          <View style={styles.supportBox}>
            <Text style={styles.supportText}>
              Please Contact{' '}
              <Text style={styles.magentaText}>support@iamscientist.ai</Text> in
              case of any query.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Registration', { courseTitle: '' })}
            >
              <Text style={styles.supportText}>
                Don't have an I Am Scientist account?{' '}
                <Text style={styles.magentaText}>Create for free</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Newsletter Section */}
          <LinearGradient
            colors={['#000000', '#001A4D']}
            style={styles.newsletterSection}
          >
            <Text style={styles.newsletterTitle}>
              Subscribe to our newsletter.
            </Text>
            <Text style={styles.newsletterSub}>
              Get updates to news and events.
            </Text>

            <View style={styles.subscriptionBox}>
              <TextInput
                placeholder="Your email address"
                placeholderTextColor="#8C8787"
                style={styles.subscriptionInput}
                value={newsletterEmail}
                onChangeText={setNewsletterEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={[styles.subscribeBtn, isSubscribing && { opacity: 0.7 }]}
                onPress={handleNewsletterSubscribe}
                disabled={isSubscribing}
              >
                <Text style={styles.subscribeText}>
                  {isSubscribing ? '...' : 'Subscribe'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.newsletterDesc}>
              We offer exciting contests, top courses and hands-on challenges.
              It's a place where students can learn, compete and grow together.
            </Text>
          </LinearGradient>

          {/* Footer Navigation */}
          <View style={styles.footerNav}>
            <View style={styles.footerCol}>
              <Text style={styles.footerLabel}>General</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Main', { screen: 'Courses' })}
              >
                <Text style={styles.footerLink}>Courses</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('AIContestDetails1')}
              >
                <Text style={styles.footerLink}>Competitions</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.upcomingBox}
                onPress={() => handleOpenURL('https://iamscientist.ai/soon')}
              >
                <Text style={styles.footerLink}>Careers </Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>(UPCOMING)</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleOpenURL('https://iamscientist.ai/affiliate')}
              >
                <Text style={styles.footerLink}>Affiliate Program</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footerCol}>
              <Text style={styles.footerLabel}>Important Links</Text>
              <TouchableOpacity
                onPress={() =>
                  handleOpenURL('https://iamscientist.ai/termscondition')
                }
              >
                <Text style={styles.footerLink}>Terms & Conditions</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleOpenURL('https://iamscientist.ai/privacy')}
              >
                <Text style={styles.footerLink}>Privacy Policy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('Main', { screen: 'Tools' })}
              >
                <Text style={styles.footerLink}>Free Tools</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleOpenURL('https://iamscientist.ai/verify-certificate')
                }
              >
                <Text style={styles.footerLink}>Verify Certificate</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.footerCol}>
              <Text style={styles.footerLabel}>Contacts</Text>
              <TouchableOpacity
                onPress={() =>
                  handleOpenURL(
                    'https://www.google.com/maps/search/?api=1&query=Office+8785+182-184,+East+Ham,+London,+UK',
                  )
                }
              >
                <Text style={styles.contactInfo}>
                  Office 8785 182-184, East Ham, London, UK.
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleOpenURL('tel:+923310001900')}
              >
                <Text style={styles.contactInfo}>+923310001900</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleOpenURL('mailto:info@iamscientist.ai')}
              >
                <Text style={styles.magentaText}>info@iamscientist.ai</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Copyright & Social */}
          <View style={styles.bottomBar}>
            <View style={styles.bottomDivider} />
            <Text style={styles.copyright}>
              Copyright © 2024, I Am Scientist
            </Text>
            <View style={styles.socialRow}>
              <TouchableOpacity
                onPress={() =>
                  handleOpenURL('https://facebook.com/iamscientist.ai')
                }
              >
                <Text style={styles.socialIcon}>fb</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleOpenURL('https://www.linkedin.com/company/i-m-scientist')
                }
              >
                <Text style={styles.socialIcon}>in</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleOpenURL('https://www.instagram.com/i_am__scientist/profilecard/?igsh=b2lwZGRqaDNmZjM2')
                }
              >
                <Text style={styles.socialIcon}>ig</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>

      {/* Floating WhatsApp Button */}
      <WhatsAppIcon />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100228',
  },
  mainGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 15,
  },
  backButton: {
    padding: 10,
  },
  backArrow: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerTitle: {
    flex: 1,
    color: 'white',
    fontSize: 24,
    textAlign: 'center',
    fontWeight: '500',
  },
  headerRight: {
    width: 40,
  },
  whatsappText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  flexInput: {
    color: 'white',
    height: 50,
    fontSize: 16,
    flex: 1,
  },
  magentaText: {
    color: '#C407B9',
  },
  logoSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  divider: {
    width: '90%',
    height: 2,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginBottom: 25,
  },
  loginCard: {
    width: '90%',
    alignSelf: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(224, 28, 244, 0.3)',
    backgroundColor: 'rgba(18, 2, 50, 0.9)',
    overflow: 'hidden',
    marginBottom: 30,
  },
  loginHeader: {
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  roleToggleContainer: {
    flexDirection: 'row',
    marginTop: 15,
    marginHorizontal: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(224, 28, 244, 0.3)',
    overflow: 'hidden',
  },
  roleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  roleBtnActive: {
    backgroundColor: '#C407B9',
  },
  roleBtnText: {
    color: '#8C8787',
    fontSize: 16,
    fontWeight: '600',
  },
  roleBtnTextActive: {
    color: 'white',
  },
  loginTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  loginBody: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(224, 28, 244, 0.3)',
    paddingHorizontal: 15,
  },
  textInput: {
    color: 'white',
    height: 50,
    fontSize: 16,
  },
  eyeIcon: {
    fontSize: 20,
  },
  forgotPass: {
    alignSelf: 'flex-start',
    marginBottom: 30,
  },
  forgotText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
  },
  signInBtn: {
    backgroundColor: '#C407B9',
    borderRadius: 10,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  supportBox: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  supportText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
  newsletterSection: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  newsletterTitle: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  newsletterSub: {
    color: 'white',
    fontSize: 22,
    marginBottom: 30,
  },
  subscriptionBox: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: 'white',
    borderRadius: 4,
    marginBottom: 30,
    overflow: 'hidden',
  },
  subscriptionInput: {
    flex: 1,
    paddingHorizontal: 15,
    color: '#333',
    fontSize: 16,
  },
  subscribeBtn: {
    backgroundColor: '#4B91F7',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subscribeText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  newsletterDesc: {
    color: 'white',
    fontSize: 18,
    lineHeight: 28,
  },
  footerNav: {
    padding: 20,
    backgroundColor: '#002663',
  },
  footerCol: {
    marginBottom: 35,
  },
  footerLabel: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  footerLink: {
    color: 'white',
    fontSize: 18,
    marginBottom: 12,
  },
  upcomingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    backgroundColor: '#018BE4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 10,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  contactInfo: {
    color: 'white',
    fontSize: 18,
    marginBottom: 15,
    lineHeight: 26,
  },
  bottomBar: {
    backgroundColor: '#002663',
    paddingBottom: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  bottomDivider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginBottom: 30,
  },
  copyright: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialIcon: {
    color: 'white',
    fontSize: 20,
    marginHorizontal: 15,
  },
  whatsappFab: {
    position: 'absolute',
    bottom: 25,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#25D366',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
});

export default TestPageScreen;
