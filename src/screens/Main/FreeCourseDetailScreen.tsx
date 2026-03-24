import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  ClockIcon,
  GlobeIcon,
  CCIcon,
  CheckIcon,
  StarFilledIcon,
  StarHalfIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PlayIcon,
  DocumentIcon,
  CodeBlockIcon,
} from '../../assets/icons/Icons';

const FreeCourseDetailScreen = ({ route }: any) => {
  const navigation = useNavigation<any>();
  const { title } = route.params || { title: "Introduction to Programming" };

  const [expandedSection, setExpandedSection] = useState<number | null>(0);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [isAllExpanded, setIsAllExpanded] = useState(false);

  const toggleAllSections = () => {
    setIsAllExpanded(!isAllExpanded);
    if (!isAllExpanded) {
      setExpandedSection(-1); // Use -1 or a special value to mean "all" or just handle it in the render
    } else {
      setExpandedSection(null);
    }
  };

  const whatYouWillLearn = [
    'Build end-to-end AI applications using PyTorch and Transformers',
    'Understand the inner workings of AI models including GPT, BERT, and Llama',
    'Use and fine-tune pre-trained models using Huggingface and Langchain',
    'Deploy AI models to production using AWS SageMaker',
    'Master problems in Machine Learning including Linear/Logistic Regression and Deep Learning',
    'Deploy production applications using FastAPI, MLflow and DVC',
    'Process & use real data with Pandas and understand SQL basics in PostgreSQL',
    'Build sophisticated AI pipelines for text and image processing',
    'Fully understand critical concepts with fully typed, clean and performant code',
    'Gain hands-on experience through real project build outs and code alongs',
  ];

  const topics = ['Artificial Intelligence', 'Deep Learning', 'TensorFlow'];

  const quarkyContent = [
    {
      title: 'Lesson 1: Introduction',
      lectures: 2,
      duration: '45 min',
      items: [
        { title: "Topic 1: What's Inside the Kit?", duration: '5 min', type: 'video' },
        { title: 'Topic 2: Build Your Own Custom Robot', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 2: Basics',
      lectures: 6,
      duration: '45 min',
      items: [
        { title: 'Topic 1: Quarky Assembly', duration: '5 min', type: 'video' },
        { title: 'Topic 2: Expansion Board Assembly', duration: '5 min', type: 'video' },
        { title: 'Topic 3: Servo Assembly', duration: '5 min', type: 'video' },
        { title: 'Topic 4: Motor Assembly', duration: '5 min', type: 'video' },
        { title: 'Topic 5: IR Sensor Assembly', duration: '5 min', type: 'video' },
        { title: 'Topic 6: Micro Servo Assembly', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 3: Mechanism Construction',
      lectures: 3,
      duration: '45 min',
      items: [
        { title: 'Topic 1: Basic Linkage Mechanisms', duration: '5 min', type: 'video' },
        { title: 'Topic 2: Assembly of Basic Linkage Mechanisms', duration: '5 min', type: 'video' },
        { title: 'Topic 3: Advanced Mechanisms', duration: '5 min', type: 'video' },
      ],
    },
  ];

  const programmingContent = [
    {
      title: 'Lesson 1: Introduction',
      lectures: 6,
      duration: '45 min',
      items: [
        { title: 'Traffic Signal', duration: '5 min', type: 'video' },
        { title: 'Programming Analogy', duration: '5 min', type: 'video' },
        { title: 'PictoBlox App Introduction', duration: '5 min', type: 'video' },
        { title: 'PictoBlox Interface', duration: '5 min', type: 'video' },
        { title: 'Activity: Make Tobi Walk', duration: '5 min', type: 'video' },
        { title: 'Quiz 1: Introduction to PictoBlox', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 2: Backdrops, Costumes, and Animation',
      lectures: 4,
      duration: '45 min',
      items: [
        { title: 'Backdrops', duration: '5 min', type: 'video' },
        { title: 'Costumes', duration: '5 min', type: 'video' },
        { title: 'Activity: Making an Animation in PictoBlox', duration: '5 min', type: 'video' },
        { title: 'Quiz 2: Backdrops, Costumes, and Animation', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 3: Drawing Shapes',
      lectures: 4,
      duration: '45 min',
      items: [
        { title: 'Shapes & Pen Extension', duration: '5 min', type: 'video' },
        { title: 'Activity 1: Draw a Square', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Draw a Triangle', duration: '5 min', type: 'video' },
        { title: 'Quiz 3: Drawing Shapes', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 4: Variables',
      lectures: 4,
      duration: '45 min',
      items: [
        { title: 'Variables in PictoBlox', duration: '5 min', type: 'video' },
        { title: "Activity 1: Tracking a Sprite's Position Using Variables", duration: '5 min', type: 'video' },
        { title: 'Activity 2: Saving User Inputs in Variables', duration: '5 min', type: 'video' },
        { title: 'Quiz 4: Variables - The Multitaskers', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 5: Arithmetic Operators',
      lectures: 3,
      duration: '45 min',
      items: [
        { title: 'Arithmetic Operators', duration: '5 min', type: 'video' },
        { title: 'Activity 1: Making an Addition Calculator', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Drawing a Shape by Inputting Values', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 6: Conditional Statements',
      lectures: 3,
      duration: '45 min',
      items: [
        { title: 'Relational Operators', duration: '5 min', type: 'video' },
        { title: 'If () Then Block', duration: '5 min', type: 'video' },
        { title: 'If () Then Else Block', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 7: Logical Operators',
      lectures: 3,
      duration: '45 min',
      items: [
        { title: 'AND, OR, and NOT Operators', duration: '5 min', type: 'video' },
        { title: 'Activity: Calculating the Grades', duration: '5 min', type: 'video' },
        { title: 'Assignment: Advanced Calculator', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 8: Loops',
      lectures: 3,
      duration: '45 min',
      items: [
        { title: 'Introduction to Loops', duration: '5 min', type: 'video' },
        { title: 'While Loop', duration: '5 min', type: 'video' },
        { title: 'For Loop', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 9: Beetle in a Maze',
      lectures: 2,
      duration: '45 min',
      items: [
        { title: 'Activity 1: Giving Beetle its Moves', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Sensing the Environment', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 10: Space Battle Game',
      lectures: 2,
      duration: '45 min',
      items: [
        { title: 'Activity 1: Setting Up the Stage', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Rocketship Controls', duration: '5 min', type: 'video' },
      ],
    },
    {
      title: 'Lesson 11: Space Battle Game (Part 2)',
      lectures: 2,
      duration: '45 min',
      items: [
        { title: 'Activity 1: Shooting Bullets', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Ghost Controls', duration: '5 min', type: 'video' },
      ],
    },
  ];

  const pythonContent = [
    {
      title: 'Lesson 1: Python Introduction',
      lectures: 5,
      duration: '45 min',
      items: [
        { title: 'Introduction to Coding', duration: '5 min', type: 'video' },
        { title: 'Introduction to Python', duration: '5 min', type: 'video' },
        { title: 'Activity: Introduce Yourself with Tobi', duration: '5 min', type: 'video' },
        { title: 'Conclusion', duration: '5 min', type: 'video' },
        { title: 'Quiz 1: Python Introduction', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 2: Animations',
      lectures: 5,
      duration: '45 min',
      items: [
        { title: 'Backdrop & Costumes', duration: '5 min', type: 'video' },
        { title: 'Functions to Control Sprites', duration: '5 min', type: 'video' },
        { title: 'Activity: Tobi Walking Animation', duration: '5 min', type: 'video' },
        { title: 'Conclusion', duration: '5 min', type: 'video' },
        { title: 'Quiz 2: Animation with Python', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 3: Algorithms',
      lectures: 6,
      duration: '45 min',
      items: [
        { title: 'Algorithm Basics', duration: '5 min', type: 'video' },
        { title: 'Flowchart and Symbols', duration: '5 min', type: 'video' },
        { title: 'Activity 1: Profit & Loss', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Eligible to Vote', duration: '5 min', type: 'video' },
        { title: 'Conclusion', duration: '5 min', type: 'video' },
        { title: 'Quiz 3: Algorithm & Flowchart', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 4: Variables and Data Types',
      lectures: 7,
      duration: '45 min',
      items: [
        { title: 'Variables Basics', duration: '5 min', type: 'video' },
        { title: 'Data Types in Python', duration: '5 min', type: 'video' },
        { title: 'Arithmetic Operators', duration: '5 min', type: 'video' },
        { title: 'Activity 1: Addition Bot', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Area Calculator', duration: '5 min', type: 'video' },
        { title: 'Conclusion', duration: '5 min', type: 'video' },
        { title: 'Quiz 4: Variables and Arithmetic Operators', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 5: Functions in Python',
      lectures: 7,
      duration: '45 min',
      items: [
        { title: 'Mathematical Functions in Python', duration: '5 min', type: 'video' },
        { title: 'Built-In Functions', duration: '5 min', type: 'video' },
        { title: 'User Defined Functions', duration: '5 min', type: 'video' },
        { title: 'Activity 1: Properties of a Cube', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Loan Interest Calculator', duration: '5 min', type: 'video' },
        { title: 'Conclusion', duration: '5 min', type: 'video' },
        { title: 'Quiz 5: Functions in Python', duration: 'Quiz', type: 'doc' },
      ],
    },
    {
      title: 'Lesson 6: Conditional Statements',
      lectures: 5,
      duration: '45 min',
      items: [
        { title: 'Control Flow Structure', duration: '5 min', type: 'video' },
        { title: 'Activity 1: Grade Calculator', duration: '5 min', type: 'video' },
        { title: 'Logical Operators', duration: '5 min', type: 'video' },
        { title: 'Activity 2: Is it a Triangle?', duration: '5 min', type: 'video' },
        { title: 'Conclusion (Lesson 6)', duration: '5 min', type: 'video' },
      ],
    },
  ];

  const getCourseContent = () => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('programming')) return programmingContent;
    if (lowerTitle.includes('python')) return pythonContent;
    return quarkyContent;
  };

  const courseContent = getCourseContent();

  const renderStars = () => {
    return (
      <View style={styles.starsRow}>
        <StarFilledIcon size={12} color="#FFD700" />
        <StarFilledIcon size={12} color="#FFD700" />
        <StarFilledIcon size={12} color="#FFD700" />
        <StarFilledIcon size={12} color="#FFD700" />
        <StarHalfIcon size={12} color="#FFD700" />
      </View>
    );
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
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Section */}
          <View style={styles.headerContainer}>
            <Text style={styles.courseTitle}>{title}</Text>
            <Text style={styles.courseDescription}>
              Master AI Engineering: PyTorch, NLP, Transformers, LLMs,
              LangChain. Real-world projects in Machine Learning & Deep
              Learning.
            </Text>

            <View style={styles.ratingRow}>
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingText}>4.7</Text>
                {renderStars()}
              </View>
              <Text style={styles.ratingCount}>(176,178 ratings)</Text>
              <Text style={styles.studentsCount}>1,174,029 students</Text>
            </View>

            <Text style={styles.createdBy}>
              Created by <Text style={styles.boldText}>Angel Coding</Text>
            </Text>

            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <ClockIcon size={14} color="#A0B0C4" />
                <Text style={styles.metaText}>Last updated 12/2024</Text>
              </View>
              <View style={styles.metaItem}>
                <GlobeIcon size={14} color="#A0B0C4" />
                <Text style={styles.metaText}>English</Text>
              </View>
              <View style={styles.metaItem}>
                <CCIcon size={14} color="#A0B0C4" />
                <Text style={styles.metaText}>
                  English, Arabic [Auto], French [Auto]
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.contentBody}>
            {/* What you'll learn */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionHeaderTitle}>What you'll learn</Text>
              <View style={styles.learnList}>
                {whatYouWillLearn.map((item, index) => (
                  <View key={index} style={styles.learnItem}>
                    <CheckIcon size={14} color="#C407B9" />
                    <Text style={styles.learnText}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Topics */}
            <View style={styles.topicsSection}>
              <Text style={styles.sectionHeaderTitleBlue}>
                Explore related topics
              </Text>
              <View style={styles.tagsContainer}>
                {topics.map((topic, index) => (
                  <View key={index} style={styles.tagBadge}>
                    <Text style={styles.tagText}>{topic}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Coding Exercises */}
            <View style={[styles.sectionContainer, styles.codingSection]}>
              <View style={styles.codingHeader}>
                <View style={styles.codeIconBox}>
                  <CodeBlockIcon size={20} color="#C407B9" />
                </View>
                <View style={styles.codingTexts}>
                  <Text style={styles.codingTitle}>Coding Exercises</Text>
                  <Text style={styles.codingSub}>
                    This course includes our updated coding exercises so you can
                    practice your skills as you learn.
                  </Text>
                  <Text style={styles.learnMore}>Learn more</Text>
                </View>
              </View>
              <View style={styles.codeSnippetBox}>
                <Text style={styles.codeLine}>
                  <Text style={styles.codePink}>def</Text>{' '}
                  <Text style={styles.codeBlue}>train_model</Text>(
                  <Text style={styles.codeYellow}>data</Text>):
                </Text>
                <Text style={styles.codeLine}>
                  {' '}
                  model = <Text style={styles.codeCyan}>create</Text>()
                </Text>
                <Text style={styles.codeLine}>
                  {' '}
                  model.fit(<Text style={styles.codeYellow}>data</Text>)
                </Text>
                <Text style={styles.codeLine}>
                  {' '}
                  <Text style={styles.codePink}>return</Text> model
                </Text>
              </View>
            </View>

            {/* Course Content */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionHeaderTitle}>Course content</Text>
              <Text style={styles.courseContentMeta}>
                13 sections • 115 lectures • 54h 32m total length
              </Text>
              <TouchableOpacity onPress={toggleAllSections}>
                <Text style={styles.expandAll}>
                  {isAllExpanded ? 'Collapse all sections' : 'Expand all sections'}
                </Text>
              </TouchableOpacity>

              <View style={styles.accordionContainer}>
                {courseContent.map((section, index) => (
                  <View key={index}>
                    <TouchableOpacity
                      style={styles.accordionHeader}
                      onPress={() => {
                        setIsAllExpanded(false);
                        setExpandedSection(
                          expandedSection === index ? null : index,
                        );
                      }}
                      activeOpacity={0.7}
                    >
                      <View style={styles.accordionTitleRow}>
                        {expandedSection === index || isAllExpanded ? (
                          <ChevronUpIcon size={16} color="#A0B0C4" />
                        ) : (
                          <ChevronDownIcon size={16} color="#A0B0C4" />
                        )}
                        <Text style={styles.accordionTitle}>
                          {section.title}
                        </Text>
                      </View>
                      <Text style={styles.accordionMeta}>
                        {section.lectures} lectures • {section.duration}
                      </Text>
                    </TouchableOpacity>

                    {(expandedSection === index || isAllExpanded) &&
                      section.items?.map((item, idx) => (
                        <TouchableOpacity
                          key={idx}
                          style={styles.lectureItem}
                          onPress={() =>
                            navigation.navigate('CourseLesson', {
                              lessonTitle: item.title,
                              courseTitle: title,
                            })
                          }
                          activeOpacity={0.7}
                        >
                          <View style={styles.lectureTitleRow}>
                            {item.type === 'video' ? (
                              <PlayIcon size={14} color="#C407B9" />
                            ) : (
                              <DocumentIcon size={14} color="#C407B9" />
                            )}
                            <Text style={styles.lectureTitle}>
                              {item.title}
                            </Text>
                          </View>
                          <Text style={styles.lectureDuration}>
                            {item.duration}
                          </Text>
                        </TouchableOpacity>
                      ))}
                  </View>
                ))}
              </View>
            </View>

            {/* Requirements */}
            <View style={styles.plainSection}>
              <Text style={styles.sectionHeaderTitleBlue}>Requirements</Text>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>
                  Basic programming knowledge (in any programming language)
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>
                  No prior knowledge of machine learning or AI is required -
                  we'll teach you everything you need to know!
                </Text>
              </View>
            </View>

            {/* Description */}
            <View style={styles.plainSection}>
              <Text style={styles.sectionHeaderTitleBlue}>Description</Text>
              <Text style={styles.descText}>
                Welcome to the Complete AI Engineer Bootcamp 2024! This
                comprehensive course is designed to take you from beginner to
                advanced AI engineer, covering everything you need to know about
                modern artificial intelligence and machine learning.
              </Text>
              {isDescExpanded && (
                <>
                  <Text style={styles.descText}>
                    By the end of this course, you will have built several
                    impressive projects to showcase in your portfolio,
                    demonstrating your ability to solve complex problems using
                    both traditional machine learning and modern generative AI.
                  </Text>
                  <Text style={styles.descText}>
                    Join thousands of other successful students and start your
                    journey to becoming a world-class AI Engineer today!
                  </Text>
                </>
              )}
              <TouchableOpacity onPress={() => setIsDescExpanded(!isDescExpanded)}>
                <Text style={styles.expandAll}>
                  {isDescExpanded ? 'Show less' : 'Show more'}
                </Text>
              </TouchableOpacity>
            </View>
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
    paddingBottom: 40,
  },
  starsRow: {
    flexDirection: 'row',
    marginLeft: 10,
    marginRight: 5,
  },
  boldText: {
    fontWeight: 'bold',
  },
  sectionHeaderTitleBlue: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  codePink: { color: '#C407B9' },
  codeBlue: { color: '#4983F6' },
  codeYellow: { color: '#FFB800' },
  codeCyan: { color: '#018BE4' },
  headerContainer: {
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 20 : 50,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  courseTitle: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  courseDescription: {
    fontSize: 14,
    color: '#D0D9E6',
    lineHeight: 22,
    marginBottom: 15,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    marginRight: 10,
  },
  ratingText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  ratingCount: {
    color: '#C407B9',
    fontSize: 12,
    marginRight: 10,
    textDecorationLine: 'underline',
  },
  studentsCount: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  createdBy: {
    color: '#D0D9E6',
    fontSize: 12,
    marginBottom: 15,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
    marginBottom: 5,
  },
  metaText: {
    color: '#A0B0C4',
    fontSize: 11,
    marginLeft: 5,
  },
  contentBody: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionContainer: {
    backgroundColor: '#0F173B',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionHeaderTitle: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  learnList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  learnItem: {
    flexDirection: 'row',
    width: '48%',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  learnText: {
    color: '#A0B0C4',
    fontSize: 10,
    marginLeft: 8,
    flex: 1,
    lineHeight: 14,
  },
  topicsSection: {
    marginBottom: 20,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagBadge: {
    backgroundColor: '#0F173B',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginRight: 10,
    marginBottom: 10,
  },
  tagText: {
    color: '#C407B9',
    fontSize: 11,
    fontWeight: 'bold',
  },
  codingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  codingHeader: {
    flexDirection: 'row',
    flex: 1,
    paddingRight: 15,
  },
  codeIconBox: {
    backgroundColor: 'rgba(196,7,185,0.2)',
    padding: 8,
    borderRadius: 5,
    height: 36,
    marginRight: 10,
  },
  codingTexts: {
    flex: 1,
  },
  codingTitle: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  codingSub: {
    color: '#A0B0C4',
    fontSize: 9,
    lineHeight: 14,
    marginBottom: 8,
  },
  learnMore: {
    color: '#C407B9',
    fontSize: 10,
    fontWeight: 'bold',
  },
  codeSnippetBox: {
    backgroundColor: '#0A102C',
    padding: 15,
    borderRadius: 8,
    flex: 0.8,
  },
  codeLine: {
    color: 'white',
    fontSize: 9,
    fontFamily: 'monospace',
    marginBottom: 3,
  },
  courseContentMeta: {
    color: '#A0B0C4',
    fontSize: 11,
    marginBottom: 10,
  },
  expandAll: {
    color: '#C407B9',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  accordionContainer: {
    borderTopWidth: 1,
    borderColor: '#1D2A54',
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#1D2A54',
  },
  accordionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  accordionTitle: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 8,
    flex: 1,
  },
  accordionMeta: {
    color: '#A0B0C4',
    fontSize: 10,
  },
  lectureItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: 24,
    borderBottomWidth: 1,
    borderColor: '#1D2A54',
  },
  lectureTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  lectureTitle: {
    color: '#A0B0C4',
    fontSize: 10,
    marginLeft: 10,
    flex: 1,
  },
  lectureDuration: {
    color: '#A0B0C4',
    fontSize: 10,
  },
  plainSection: {
    marginBottom: 25,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bulletDot: {
    color: '#C407B9',
    fontSize: 12,
    marginRight: 8,
    lineHeight: 16,
  },
  bulletText: {
    color: '#A0B0C4',
    fontSize: 11,
    lineHeight: 16,
    flex: 1,
  },
  descText: {
    color: '#A0B0C4',
    fontSize: 11,
    lineHeight: 16,
    marginBottom: 12,
  },
});

export default FreeCourseDetailScreen;
