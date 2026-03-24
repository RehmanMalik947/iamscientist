import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { RootNavigationProp } from '../../types/navigation';
import {
  FreeToolsIcon,
  PaidToolsIcon,
  SelectIcon,
} from '../../assets/icons/Icons';

const { width } = Dimensions.get('window');

const ToolsScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedToolId, setSelectedToolId] = useState(1);

  const tools = [
    {
      id: 1,
      title: 'Tags Generator',
      isFree: true,
      image: require('../../assets/images/Tags Generator.png'),
    },
    {
      id: 2,
      title: 'Blog Title Generator',
      isFree: true,
      image: require('../../assets/images/Blog title generator.png'),
    },
    {
      id: 3,
      title: 'Text Rephrase',
      isFree: true,
      image: require('../../assets/images/Text Rephrase.png'),
    },
    {
      id: 4,
      title: 'Cover Letter Generator',
      isFree: true,
      image: require('../../assets/images/Cover letter generator.png'),
    },
    {
      id: 5,
      title: 'Business Name Generator',
      isFree: true,
      image: require('../../assets/images/Business name generator.png'),
    },
    {
      id: 6,
      title: 'Problem Agitate Solution Generator',
      isFree: true,
      image: require('../../assets/images/Problem agitate solution generator.png'),
    },
    {
      id: 7,
      title: 'Video Title Generator',
      isFree: false,
      image: require('../../assets/images/Video title generator.png'),
    },
    {
      id: 8,
      title: 'Text Web Scrapper',
      isFree: false,
      image: require('../../assets/images/text web scrapper.png'),
    },
  ];

  const filteredTools = tools.filter(tool => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Free') return tool.isFree;
    if (activeTab === 'Paid') return !tool.isFree;
    return true;
  });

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
          <Text style={styles.headerTitle}>All AI Tools</Text>
        </View>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <LinearGradient
            colors={['#4E03A2', '#280252']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.tabWrapper}
          >
            <TouchableOpacity
              style={[styles.tab, activeTab === 'All' && styles.activeTab]}
              onPress={() => setActiveTab('All')}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'All' && styles.activeTabText,
                ]}
              >
                All tools
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === 'Free' && styles.activeTab]}
              onPress={() => setActiveTab('Free')}
            >
              <FreeToolsIcon size={14} style={styles.tabIcon} />
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'Free' && styles.activeTabText,
                ]}
              >
                Free Tools
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === 'Paid' && styles.activeTab]}
              onPress={() => setActiveTab('Paid')}
            >
              <PaidToolsIcon size={14} style={styles.tabIcon} />
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'Paid' && styles.activeTabText,
                ]}
              >
                Paid Tools
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.grid}>
            {filteredTools.map(tool => (
              <TouchableOpacity
                key={tool.id}
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedToolId(tool.id);
                  if (tool.id === 1) navigation.navigate('TagGenerator');
                  else if (tool.id === 2)
                    navigation.navigate('BlogTitleGenerator');
                  else if (tool.id === 3) navigation.navigate('TextRephrase');
                  else if (tool.id === 4)
                    navigation.navigate('CoverLetterGenerator');
                  else if (tool.id === 5)
                    navigation.navigate('BusinessNameGenerator');
                  else if (tool.id === 6)
                    navigation.navigate('ProblemAgitateSolutionGenerator');
                  else if (tool.id === 7)
                    navigation.navigate('VideoTitleGenerator');
                  else if (tool.id === 8)
                    navigation.navigate('TextWebScrapper');
                }}
                style={[
                  styles.card,
                  tool.id === selectedToolId && styles.selectedCard,
                ]}
              >
                {tool.id === selectedToolId && (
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
                    tool.id === selectedToolId && styles.cardInnerSelected,
                  ]}
                >
                  {/* Badge */}
                  <View style={styles.badgeContainer}>
                    {tool.isFree ? (
                      <View style={styles.freeBadge}>
                        <Text style={styles.badgeText}>FREE</Text>
                      </View>
                    ) : (
                      <PaidToolsIcon size={20} />
                    )}
                  </View>

                  <View style={styles.iconContainer}>
                    <Image
                      source={tool.image}
                      style={styles.toolImage}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.cardTitle}>{tool.title}</Text>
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
  header: {
    paddingTop: 40,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
  },
  tabContainer: {
    paddingHorizontal: 30,
    marginBottom: 20,
  },
  tabWrapper: {
    flexDirection: 'row',
    borderRadius: 25,
    padding: 4,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    flex: 1,
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: 'white',
  },
  tabText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#100228',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: (width - 60) / 2,
    aspectRatio: 0.85,
    marginBottom: 20,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.05)',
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
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 13,
  },
  cardInnerSelected: {
    backgroundColor: '#100228',
  },
  checkPos: {
    position: 'absolute',
    top: 5,
    left: 5,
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
  badgeContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 3,
  },
  freeBadge: {
    backgroundColor: 'white',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    color: '#100228',
    fontSize: 10,
    fontWeight: 'bold',
  },
  iconContainer: {
    width: '100%',
    height: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  toolImage: {
    width: '70%',
    height: '70%',
  },
  cardTitle: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tabIcon: {
    marginRight: 4,
  },
});

export default ToolsScreen;
