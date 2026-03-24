import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { SettingIcon } from '../../assets/icons/Icons';
import Svg, {
  Text as SvgText,
  Defs,
  LinearGradient as SvgGradient,
  Stop,
} from 'react-native-svg';
import { AuthNavigationProp } from '../../types/navigation';

const { width } = Dimensions.get('window');

const SpectrumGradient = [
  { offset: '1.88%', color: '#DC52D1' },
  { offset: '22.32%', color: '#AD67DE' },
  { offset: '42.25%', color: '#018BE4' },
  { offset: '62.18%', color: '#00786C' },
  { offset: '81.6%', color: '#009D7D' },
  { offset: '100%', color: '#8DD673' },
];

const GradientText = ({ text, fontSize, fontWeight, style }: any) => {
  return (
    <View style={style}>
      <Svg height={fontSize * 1.5} width={width}>
        <Defs>
          <SvgGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            {SpectrumGradient.map((s, i) => (
              <Stop key={i} offset={s.offset} stopColor={s.color} />
            ))}
          </SvgGradient>
        </Defs>
        <SvgText
          fill="url(#grad)"
          fontSize={fontSize}
          fontWeight={fontWeight}
          x="50%"
          y={fontSize}
          textAnchor="middle"
        >
          {text}
        </SvgText>
      </Svg>
    </View>
  );
};

interface Props {
  navigation: AuthNavigationProp;
}

const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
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
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>I Am Scientist</Text>
          <TouchableOpacity style={styles.settingsBtn} activeOpacity={0.7}>
            <SettingIcon width={28} height={28} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.textContainer}>
            <GradientText
              text="Welcome"
              fontSize={32}
              fontWeight="900"
              style={styles.welcomeGradient}
            />
            <GradientText
              text="To Free AI Tools"
              fontSize={32}
              fontWeight="900"
            />
          </View>

          {/* Center Image */}
          <View style={styles.imageWrapper}>
            <Image
              source={require('../../assets/images/collage.png')}
              style={styles.mainImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Action Button with Gradient Border */}
        <View style={styles.footer}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Main')}
            style={styles.buttonShadow}
          >
            <View style={styles.gradientBorder}>
              <View style={styles.innerButton}>
                <View style={styles.btnContent}>
                  <Text style={styles.buttonText}>Try It Now</Text>
                </View>
              </View>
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
    paddingHorizontal: 25,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    marginTop: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  settingsBtn: {
    position: 'absolute',
    right: 0,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  welcomeGradient: {
    marginBottom: -10,
  },
  imageWrapper: {
    width: width * 1.1,
    height: width * 1.1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainImage: {
    width: '80%',
    height: '80%',
  },
  footer: {
    paddingBottom: 40,
    width: '100%',
  },
  buttonShadow: {
    elevation: 8,
    shadowColor: '#D100A4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  gradientBorder: {
    padding: 2, // Border thickness
    borderRadius: 14,
  },
  innerButton: {
    backgroundColor: '#1D013C',
    borderRadius: 16,
    overflow: 'hidden',
  },
  btnContent: {
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#C407B9',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;
