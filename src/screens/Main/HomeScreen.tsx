import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {
  LogoIcon,
  HelpIcon,
  SelectIcon,
  TestIcon,
} from '../../assets/icons/Icons';

import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [selectedId, setSelectedId] = React.useState(1);

  const items = [
    {
      id: 1,
      title: 'AI Tools',
      image: require('../../assets/images/AI Tools.png'),
      onPress: () => navigation.navigate('Tools'),
    },
    {
      id: 2,
      title: 'AI Course Registration',
      image: require('../../assets/images/AI Course Registeration.png'),
      onPress: () => navigation.navigate('AICourseRegistration'),
    },
    {
      id: 3,
      title: 'AI Contest Registration',
      image: require('../../assets/images/AI Contest Registeration.png'),
      onPress: () => navigation.navigate('AIContestDetails1'),
    },
    {
      id: 4,
      title: 'AI Dumps',
      image: require('../../assets/images/AI Dumps.png'),
      onPress: () => navigation.navigate('AIDumps'),
    },
    {
      id: 5,
      title: 'Start Test',
      isTest: true,
      onPress: () => navigation.navigate('TestPage'),
    },
    {
      id: 6,
      title: 'Help',
      isHelp: true,
      onPress: () => navigation.navigate('HelpDesk'),
    },
  ];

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
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header/Logo Section */}
          <View style={styles.header}>
            <LogoIcon width={140} height={140} />
          </View>

          {/* Grid Section */}
          <View style={styles.grid}>
            {items.map(item => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedId(item.id);
                  item.onPress?.();
                }}
                style={[
                  styles.card,
                  item.id === selectedId && styles.selectedCard,
                ]}
              >
                {item.id === selectedId && (
                  <>
                    <LinearGradient
                      colors={['#DC52D1', '#AD67DE', '#018BE4', '#8DD673']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.selectedBorder}
                    />
                    <View style={styles.checkPos}>
                      <View style={styles.checkCircle}>
                        <SelectIcon size={12} color="white" />
                      </View>
                    </View>
                  </>
                )}

                <View
                  style={[
                    styles.cardInner,
                    item.id === selectedId && styles.cardInnerSelected,
                  ]}
                >
                  <View style={styles.iconContainer}>
                    {item.isHelp ? (
                      <HelpIcon size={60} />
                    ) : item.isTest ? (
                      <TestIcon size={60} />
                    ) : (
                      <Image
                        source={item.image}
                        style={styles.cardImage}
                        resizeMode="contain"
                      />
                    )}
                  </View>
                  <Text style={styles.cardLabel}>{item.title}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  header: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
  logoTitleContainer: {
    alignItems: 'center',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: (width - 80) / 2,
    aspectRatio: 1,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedCard: {
    padding: 2,
  },
  selectedBorder: {
    ...StyleSheet.absoluteFillObject,
  },
  cardInner: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  cardInnerSelected: {
    backgroundColor: '#100228',
  },
  iconContainer: {
    width: '100%',
    height: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardImage: {
    width: '80%',
    height: '80%',
  },
  cardLabel: {
    color: 'white',
    fontSize: 12,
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
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#28c1ea',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
