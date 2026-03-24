import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, StatusBar, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { LogoIcon } from '../../assets/icons/Icons';
import { COLORS } from '../../constants/theme';
import { SplashScreenProps } from '../../types/navigation';

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 100,
      duration: 3000,
      useNativeDriver: false, // width animation requires useNativeDriver: false
    }).start(({ finished }) => {
      if (finished) {
        navigation.replace('WelcomeScreen');
      }
    });
  }, [progressAnim, navigation]);

  const width = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1D013C"
        translucent={false}
      />
      <LinearGradient
        colors={COLORS.Gradient.colors}
        start={COLORS.Gradient.start}
        end={COLORS.Gradient.end}
        style={styles.container}
      >
        <View style={styles.centerContent}>
          <LogoIcon style={styles.logo} />
          <Text style={styles.title}>FREE AI TOOLS GENERATOR</Text>
        </View>
        <View style={styles.progressContainer}>
          <Animated.View style={[styles.progressBar, { width }]}>
            <LinearGradient
              colors={['#e85bc1', '#28c1ea', '#58e874']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFillObject}
            />
          </Animated.View>
        </View>
      </LinearGradient>
    </>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -40,
  },
  logo: {
    width: 170,
    height: 170,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
    marginTop: -30,
  },
  progressContainer: {
    position: 'absolute',
    bottom: '15%',
    alignSelf: 'center',
    width: '75%',
    height: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
});
