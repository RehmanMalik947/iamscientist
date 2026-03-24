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

const ProblemAgitateSolutionGeneratorScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [formData, setFormData] = useState({
    product: '',
    audience: '',
    problem: '',
  });
  const [generatedOutput, setGeneratedOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    if (!formData.product || !formData.problem) {
      Toast.show({
        type: 'error',
        text1: 'Missing Input',
        text2: 'Please specify the product and the problem.',
      });
      return;
    }

    setIsLoading(true);
    setGeneratedOutput('');

    try {
      const prompt = `Create a marketing copy using the Problem-Agitate-Solution (PAS) framework for ${
        formData.product
      }. 
      ${
        formData.audience
          ? `The target audience/customer is: ${formData.audience}.`
          : ''
      } 
      The core problem being solved is: ${formData.problem}. 
      Break it down into three clear sections: Problem, Agitate, and Solution.`;

      const res = await aiToolsAPI.generate(prompt);

      if (res.status === 200 && res.data.response) {
        setGeneratedOutput(res.data.response);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'PAS copy generated!',
        });
      } else {
        throw new Error('No response from AI');
      }
    } catch (err: any) {
      console.log('Gemini Tool Error:', err);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to generate copy. Please try again.',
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
          <Text style={styles.headerTitle}>P.A.S. Framework gen.</Text>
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
                label="Product / Service Name"
                value={formData.product}
                onChangeText={(text: string) =>
                  handleInputChange('product', text)
                }
              />

              <GradientInput
                label="Target Audience"
                value={formData.audience}
                onChangeText={(text: string) =>
                  handleInputChange('audience', text)
                }
              />

              <GradientInput
                label="Main Problem Solved"
                value={formData.problem}
                multiline
                numberOfLines={4}
                style={styles.textArea}
                onChangeText={(text: string) =>
                  handleInputChange('problem', text)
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
                    {isLoading ? 'Generating...' : 'Submit'}
                  </Text>
                </View>
              </TouchableOpacity>

              {generatedOutput ? (
                <View style={styles.outputContainer}>
                  <Text style={styles.outputLabel}>PAS Framework Copy:</Text>
                  <ScrollView
                    style={styles.outputScrollView}
                    showsVerticalScrollIndicator={true}
                    nestedScrollEnabled={true}
                  >
                    <Text style={styles.outputArea}>{generatedOutput}</Text>
                  </ScrollView>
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
    fontSize: 20,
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
  textArea: {
    height: 100,
    textAlignVertical: 'top',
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
  outputScrollView: {
    maxHeight: 400,
  },
  outputArea: {
    color: '#FFFFFF',
    lineHeight: 24,
    fontSize: 15,
  },
});

export default ProblemAgitateSolutionGeneratorScreen;
