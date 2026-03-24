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
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/theme';
import { RootNavigationProp } from '../../types/navigation';
import Toast from 'react-native-toast-message';
import { aiToolsAPI } from '../../services/ApiService';

const GradientInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
  numberOfLines,
  style,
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
        />
      </View>
    </LinearGradient>
  </View>
);

const TextWebScrapperScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [formData, setFormData] = useState({
    url: '',
    elements: '',
  });
  const [generatedOutput, setGeneratedOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    if (!formData.url) {
      Toast.show({
        type: 'error',
        text1: 'Missing Input',
        text2: 'Please specify the website URL.',
      });
      return;
    }

    setIsLoading(true);
    setGeneratedOutput('');

    try {
      const prompt = `Simulate a web scrap of the following URL: ${
        formData.url
      }. 
      The user wants to extract the following specific content or information: ${
        formData.elements || 'General summary'
      }. 
      Please provide a structured text representation of what that webpage likely contains based on the context of the URL and requested elements.`;

      const res = await aiToolsAPI.generate(prompt);

      if (res.status === 200 && res.data.response) {
        setGeneratedOutput(res.data.response);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Web content simulated!',
        });
      } else {
        throw new Error('No response from AI');
      }
    } catch (err: any) {
      console.log('Gemini Tool Error:', err);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to scrap data. Please try again.',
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
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Text Web Scrapper</Text>
          <View style={styles.headerRightPlaceholder} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.formContainer}>
              <GradientInput
                label="Website URL"
                value={formData.url}
                keyboardType="url"
                onChangeText={(text: string) => handleInputChange('url', text)}
              />

              <GradientInput
                label="What Content To Extract?"
                value={formData.elements}
                onChangeText={(text: string) =>
                  handleInputChange('elements', text)
                }
              />

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.submitBtnContainer}
                onPress={handleGenerate}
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
                    {isLoading ? 'Scrapping...' : 'Submit'}
                  </Text>
                </View>
              </TouchableOpacity>

              {generatedOutput ? (
                <View style={styles.outputContainer}>
                  <Text style={styles.outputLabel}>
                    Scrapped Content Result:
                  </Text>
                  <TextInput
                    style={styles.outputArea}
                    multiline
                    editable={false}
                    value={generatedOutput}
                  />
                </View>
              ) : null}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    color: 'white',
    fontSize: 28,
    fontWeight: '300',
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerRightPlaceholder: {
    width: 40,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingBottom: 40,
    paddingTop: 20,
  },
  formContainer: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    marginLeft: 2,
  },
  gradientBorderWrap: {
    borderRadius: 10,
    padding: 1.2,
  },
  inputBackground: {
    backgroundColor: 'rgba(18, 2, 50, 0.5)',
    borderRadius: 9,
    overflow: 'hidden',
  },
  input: {
    color: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    minHeight: 48,
  },
  submitBtnContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  submitBtn: {
    width: '50%',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#C407B9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  outputContainer: {
    marginTop: 30,
    width: '100%',
    backgroundColor: 'rgba(18, 2, 50, 0.5)',
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  outputLabel: {
    color: '#E01CF4',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  outputArea: {
    color: '#FFFFFF',
    lineHeight: 24,
    fontSize: 15,
    minHeight: 200,
    maxHeight: 400,
  },
});

export default TextWebScrapperScreen;
