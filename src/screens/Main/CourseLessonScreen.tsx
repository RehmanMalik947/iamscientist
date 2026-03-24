import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const CourseLessonScreen = ({ route }: any) => {
  const navigation = useNavigation<any>();
  const { lessonTitle, courseTitle } = route.params || {
    lessonTitle: "Topic 1: What's Inside the Kit?",
    courseTitle: "Quarky Creator's Kit Course",
  };

  const [currentStep, setCurrentStep] = useState(0);

  // Mapping for the lesson content based on images found in the project
  const courseData: any = {
    "Topic 1: What's Inside the Kit?": [
      {
        type: 'content',
        title: 'Mechanical Components',
        description: 'The kit includes various mechanical parts like blocks, connectors, and mounting plates.',
        image: require('../../assets/images/creators-kits/creators-kits/mechanical.png'),
      },
      {
        type: 'content',
        title: 'Electrical Components',
        description: 'You will find Quarky, expansion boards, servos, motors, and sensors.',
        image: require('../../assets/images/creators-kits/creators-kits/electrical.png'),
      },
      {
        type: 'content',
        title: 'Accessories & Tools',
        description: 'Tools like the screwdriver and fasteners like lock nuts are essential for assembly.',
        image: require('../../assets/images/creators-kits/creators-kits/parts.png'),
      },
      {
        type: 'question',
        title: 'Check Your Knowledge',
        question: 'Which of the following is NOT included in the Creator\'s Kit?',
        options: ['Quarky Board', 'Servo Motor', 'Welding Machine', 'IR Sensor'],
        correctAnswer: 2,
      }
    ],
    "Topic 2: Build Your Own Custom Robot": [
      {
        type: 'content',
        title: 'Creative Assembly',
        description: 'You can combine parts to create your own unique robot designs.',
        image: require('../../assets/images/creators-kits/creators-kits/custom-robot.png'),
      }
    ],
    "Topic 1: Quarky Assembly": [
      {
        type: 'content',
        title: 'Quarky Main Assembly',
        description: 'Start by assembling the main Quarky unit. Follow the visual guide for alignment.',
        image: require('../../assets/images/creators-kits/creators-kits/assembly_static.png'),
      },
      {
        type: 'content',
        title: 'Step-by-Step Guide',
        description: 'Attach the base plates to the central processor carefully.',
        image: require('../../assets/images/creators-kits/creators-kits/assembly.gif'),
      },
    ],
    "Topic 2: Expansion Board Assembly": [
      {
        type: 'content',
        title: 'Expansion Board',
        description: 'The expansion board adds more ports for sensors and servos.',
        image: require('../../assets/images/creators-kits/creators-kits/expansion-board.png'),
      },
      {
        type: 'content',
        title: 'Mounting the Board',
        description: 'Secure the expansion board on top of Quarky using the provided spacers.',
        image: require('../../assets/images/creators-kits/creators-kits/assembly-expansion-board.gif'),
      },
    ],
    "Topic 3: Servo Assembly": [
      {
        type: 'content',
        title: 'Servo Motor',
        description: 'The servo motor allows for controlled movement of various robot parts.',
        image: require('../../assets/images/creators-kits/creators-kits/servo-motor.png'),
      },
      {
        type: 'content',
        title: 'Mounting the Servo',
        description: 'Attach the servo motor to the frame using the metal servo mount.',
        image: require('../../assets/images/creators-kits/creators-kits/servo-assembly.gif'),
      },
    ],
    "Topic 4: Motor Assembly": [
      {
        type: 'content',
        title: 'High Speed Motor',
        description: 'Main wheels are driven by high-speed DC motors.',
        image: require('../../assets/images/creators-kits/creators-kits/high-speed-motor.png'),
      },
      {
        type: 'content',
        title: 'Motor Mounting',
        description: 'Secure the motor to the base plate using the motor assembly brackets.',
        image: require('../../assets/images/creators-kits/creators-kits/motor-assembly.gif'),
      },
    ],
    "Topic 5: IR Sensor Assembly": [
      {
        type: 'content',
        title: 'IR Sensor',
        description: 'Infrared sensors allow the robot to see nearby objects or follow lines.',
        image: require('../../assets/images/creators-kits/creators-kits/ir-sensor-assembly_static.png'),
      },
      {
        type: 'content',
        title: 'Placement',
        description: 'Place the sensor at the front of the robot for obstacle detection.',
        image: require('../../assets/images/creators-kits/creators-kits/ir-sensor-placement.png'),
      },
      {
        type: 'content',
        title: 'Installation Guide',
        description: 'Secure the IR sensor using the M3 bolts.',
        image: require('../../assets/images/creators-kits/creators-kits/ir-sensor-assembly.gif'),
      }
    ],
    "Topic 6: Micro Servo Assembly": [
      {
        type: 'content',
        title: 'Micro Servo',
        description: 'Micro servos are used for small, precise movements.',
        image: require('../../assets/images/creators-kits/creators-kits/micro-servo.png'),
      },
      {
        type: 'content',
        title: 'Assembly Animation',
        description: 'Watch carefully how the servo horn is attached.',
        image: require('../../assets/images/creators-kits/creators-kits/micro-servo-assembly.gif'),
      },
      {
        type: 'question',
        title: 'Servo Usage',
        question: 'What is the main purpose of a micro-servo?',
        options: ['To store energy', 'To provide precise angular rotation', 'To connect to the internet', 'To act as a light sensor'],
        correctAnswer: 1,
      }
    ],
    "Topic 1: Basic Linkage Mechanisms": [
      {
        type: 'content',
        title: 'Parallel Linkage',
        description: 'In a parallel linkage, the connected links move parallel to each other.',
        image: require('../../assets/images/creators-kits/creators-kits/parallel-linkage.gif'),
      },
      {
        type: 'content',
        title: 'Cross Linkage',
        description: 'Cross linkage allows for complex movements in robotic arms.',
        image: require('../../assets/images/creators-kits/creators-kits/cross-linkage.gif'),
      },
      {
        type: 'content',
        title: 'Corner Linkage',
        description: 'Corner linkages transfer motion across perpendicular directions.',
        image: require('../../assets/images/creators-kits/creators-kits/corner-linkage.gif'),
      },
    ],
    "Topic 2: Assembly of Basic Linkage Mechanisms": [
      {
        type: 'content',
        title: 'Assembling Linkages',
        description: 'Use the bolts and lock nuts to assemble the linkage bars.',
        image: require('../../assets/images/creators-kits/creators-kits/parallel-linkage-assembly.gif'),
      },
    ],
    "Topic 3: Advanced Mechanisms": [
      {
        type: 'content',
        title: 'Gripper Mechanism',
        description: 'The gripper mechanism uses a servo to open and close its jaws.',
        image: require('../../assets/images/creators-kits/creators-kits/gripper-mechanism.gif'),
      },
      {
        type: 'content',
        title: 'Pick and Place',
        description: 'This robot can lift an object from one place and put it in another.',
        image: require('../../assets/images/creators-kits/creators-kits/pick-and-place-mechanism.gif'),
      },
      {
        type: 'content',
        title: 'Scissor Mechanism',
        description: 'Scissor mechanisms use crossed bars to create extendable structures.',
        image: require('../../assets/images/creators-kits/creators-kits/scissor-mechanism-with-servos.gif'),
      },
      {
        type: 'question',
        title: 'Advanced Check',
        question: 'Which mechanism is best for grabbing objects?',
        options: ['Parallel Linkage', 'Gripper Mechanism', 'IR Sensor', 'Expansion Board'],
        correctAnswer: 1,
      }
    ],

    // Introduction to Programming Course Data
    "Traffic Signal": [
      {
        type: 'content',
        title: 'Real World Logic',
        description: 'Think about how a traffic signal works. It follows a strictly timed sequence: Red, Yellow, and then Green.',
        image: require('../../assets/images/for-kids/for-kids/traffic-signal.gif'),
      },
      {
        type: 'content',
        title: 'Programming Traffic Lights',
        description: 'In programming, we use loops and delays to simulate these real-world events.',
        image: require('../../assets/images/for-kids/for-kids/traffic-signal-group.gif'),
      },
    ],
    "PictoBlox App Introduction": [
      {
        type: 'content',
        title: 'What is PictoBlox?',
        description: 'PictoBlox is a graphical programming software based on Scratch that allows you to code robots and create AI projects.',
        image: require('../../assets/images/for-kids/for-kids/installing-pictoblox.gif'),
      },
    ],
    "PictoBlox Interface": [
      {
        type: 'content',
        title: 'The Coding Workspace',
        description: 'The interface is divided into key areas: The Stage (where the action happens), the Block Palette (coding blocks), and the Scripting Area (where you build code).',
        image: require('../../assets/images/programming_quizzes/interface.png'),
      },
    ],
    "Introduction to Loops": [
      {
        type: 'content',
        title: 'Repeating Actions',
        description: 'Loops are used to repeat a set of instructions forever or for a specific number of times.',
        image: require('../../assets/images/programming_quizzes/loops.png'),
      },
      {
        type: 'question',
        title: 'Loops Quiz',
        question: 'What is the purpose of a "Forever" loop?',
        options: ['To stop the program', 'To repeat an action indefinitely', 'To change the sprite color once', 'To delete a variable'],
        correctAnswer: 1,
      }
    ],
    "Variables in PictoBlox": [
      {
        type: 'content',
        title: 'What is a Variable?',
        description: 'Think of a variable as a container or a box that can store information, like a player\'s score or speed.',
        image: require('../../assets/images/programming_quizzes/variables.png'),
      },
      {
        type: 'question',
        title: 'Variables Quiz',
        question: 'Which of the following would you store in a variable?',
        options: ['The background color', 'The player\'s current score', 'The name of the app', 'The computer\'s brand'],
        correctAnswer: 1,
      }
    ],
    "If () Then Block": [
      {
        type: 'content',
        title: 'Making Decisions',
        description: 'Conditions allow the program to make decisions. "If it is raining, then open the umbrella."',
        image: require('../../assets/images/programming_quizzes/logic.png'),
      },
      {
        type: 'question',
        title: 'Logic Quiz',
        question: 'In an "If-Then" block, when does the "Then" part run?',
        options: ['Only if the condition is true', 'Every 10 seconds', 'When the program starts', 'Only if the condition is false'],
        correctAnswer: 0,
      }
    ],
    "Arithmetic Operators": [
      {
        type: 'content',
        title: 'Math in Programming',
        description: 'Computers use arithmetic operators like plus (+), minus (-), multiply (*), and divide (/) to perform calculations.',
        image: require('../../assets/images/programming_quizzes/math.png'),
      },
      {
        type: 'question',
        title: 'Math Quiz',
        question: 'Which symbol is used for multiplication in most programming languages?',
        options: ['+', 'x', '*', '÷'],
        correctAnswer: 2,
      }
    ],
    "Activity: Setting Up the Stage": [
      {
        type: 'content',
        title: 'Game Design',
        description: 'Before coding the movements, we need to set up our space environment with a rocketship and alien sprites.',
        image: require('../../assets/images/programming_quizzes/game.png'),
      },
    ],
    "Activity 1: Shooting Bullets": [
      {
        type: 'content',
        title: 'Game Mechanics',
        description: 'Learn how to create clones of a bullet sprite to shoot multiple beams in your game.',
        image: require('../../assets/images/programming_quizzes/game.png'),
      },
      {
        type: 'question',
        title: 'Game Logic',
        question: 'Which event should trigger the rocketship to shoot a bullet?',
        options: ['When Green Flag is clicked', 'When Space Key is pressed', 'When Backdrop switches', 'When Timer reaches 10'],
        correctAnswer: 1,
      }
    ],
    "Quiz 1: Introduction to PictoBlox": [
      {
        type: 'question',
        title: 'Quick Quiz',
        question: 'Which area in PictoBlox is used to drag and drop coding blocks?',
        options: ['Stage', 'Scripting Area', 'Backdrop Library', 'Costume Tab'],
        correctAnswer: 1,
      }
    ],
    "Backdrops": [
      {
        type: 'content',
        title: 'Setting the Stage',
        description: 'Backdrops are the backgrounds of your project. You can choose them from the library or upload your own.',
        image: require('../../assets/images/for-kids/for-kids/backdrop-selection.png'),
      },
    ],
    "Costumes": [
      {
        type: 'content',
        title: 'Sprite Costumes',
        description: 'Costumes allow you to change the appearance of your sprite.',
        image: require('../../assets/images/for-kids/for-kids/costume-tab.png'),
      },
      {
        type: 'content',
        title: 'Switching Costumes',
        description: 'Use the "Switch Costume to" block to change how Tobi looks.',
        image: require('../../assets/images/for-kids/for-kids/change-costume-script.png'),
      },
    ],

    // Introduction to Python Course Data
    "Introduction to Coding": [
      {
        type: 'content',
        title: 'What is Coding?',
        description: 'Coding is the process of giving instructions to a computer to perform specific tasks.',
        image: require('../../assets/images/for-kids/for-kids/overview.png'),
      },
    ],
    "Algorithm Basics": [
      {
        type: 'content',
        title: 'What is an Algorithm?',
        description: 'An algorithm is a step-by-step set of instructions to solve a problem or complete a task.',
        image: require('../../assets/images/for-kids/for-kids/flow-chart.png'),
      },
    ],
    "Flowchart and Symbols": [
      {
        type: 'content',
        title: 'Visualizing Logic',
        description: 'Flowcharts use different shapes like ovals, rectangles, and diamonds to represent different types of steps.',
        image: require('../../assets/images/for-kids/for-kids/flow-chart.png'),
      },
    ],
    "Functions to Control Sprites": [
      {
        type: 'content',
        title: 'Python Functions',
        description: 'In Python, we use functions to tell our sprites what to do. For example, sprite.forward(100) moves them ahead.',
        image: require('../../assets/images/for-kids/for-kids/block-code.gif'),
      },
    ],
    "Quiz 1: Python Introduction": [
      {
        type: 'question',
        title: 'Python Quiz',
        question: 'Which of these best describes Python?',
        options: ['A type of snake', 'A programming language', 'A gaming console', 'A hardware kit'],
        correctAnswer: 1,
      }
    ],
    "Introduction to Python": [
      {
        type: 'content',
        title: 'Meet Python',
        description: 'Python is a powerful, yet simple programming language used by engineers at Google, NASA, and Netflix!',
        image: require('../../assets/images/programming_quizzes/python_logo.png'),
      },
    ],
    "Mathematical Functions in Python": [
      {
        type: 'content',
        title: 'Math & Python',
        description: 'Python can calculate complex math equations instantly using built-in mathematical operators.',
        image: require('../../assets/images/programming_quizzes/math.png'),
      },
    ],
    "Control Flow Structure": [
      {
        type: 'content',
        title: 'If, Else in Python',
        description: 'Control flow determines the order in which the code is executed based on conditions.',
        image: require('../../assets/images/programming_quizzes/logic.png'),
      },
    ],
  };

  // Get steps for the current lesson or default to first topic if not found
  const lessonSteps = courseData[lessonTitle] || courseData["Topic 1: What's Inside the Kit?"];

  const handleNext = () => {
    if (currentStep < lessonSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigation.goBack();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const step = lessonSteps[currentStep];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <LinearGradient colors={['#100228', '#1D013C', '#280252']} style={styles.gradient}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.courseName} numberOfLines={1}>{courseTitle}</Text>
            <Text style={styles.lessonName} numberOfLines={1}>{lessonTitle}</Text>
          </View>
          <View style={styles.progressContainer}>
             <Text style={styles.progressText}>{currentStep + 1}/{lessonSteps.length}</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.stepTitle}>{step.title}</Text>
            
            {step.type === 'content' ? (
              <>
                {step.image && (
                  <View style={styles.imageWrapper}>
                    <Image 
                       source={step.image} 
                       style={styles.contentImage} 
                       resizeMode="contain"
                    />
                  </View>
                )}
                <Text style={styles.descriptionText}>{step.description}</Text>
              </>
            ) : (
              <View style={styles.questionWrapper}>
                <Text style={styles.questionText}>{step.question}</Text>
                {step.options?.map((option: any, index: number) => (
                  <TouchableOpacity 
                    key={index} 
                    style={styles.optionBtn}
                    onPress={() => {
                        // In a real app, we would track if it's correct
                    }}
                  >
                    <Text style={styles.optionText}>{String.fromCharCode(65 + index)}. {option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </ScrollView>

        {/* Footer Navigation */}
        <View style={styles.footer}>
          <TouchableOpacity 
            onPress={handlePrev} 
            disabled={currentStep === 0}
            style={[styles.navBtn, currentStep === 0 && styles.disabledBtn]}
          >
            <Text style={styles.navBtnText}>Previous</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleNext} style={styles.nextBtn}>
            <Text style={styles.navBtnText}>
              {currentStep === lessonSteps.length - 1 ? 'Finish' : 'Next'}
            </Text>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backArrow: {
    color: 'white',
    fontSize: 28,
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 10,
  },
  courseName: {
    color: '#C407B9',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  lessonName: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressContainer: {
    backgroundColor: 'rgba(196, 7, 185, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  progressText: {
    color: '#C407B9',
    fontSize: 12,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  card: {
    backgroundColor: 'rgba(18, 2, 50, 0.5)',
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    minHeight: 400,
  },
  stepTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  imageWrapper: {
    width: '100%',
    height: 250,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  contentImage: {
    width: '100%',
    height: '100%',
  },
  descriptionText: {
    color: '#D0D9E6',
    fontSize: 16,
    lineHeight: 24,
  },
  questionWrapper: {
    marginTop: 10,
  },
  questionText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    lineHeight: 26,
  },
  optionBtn: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  optionText: {
    color: 'white',
    fontSize: 16,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'space-between',
    backgroundColor: '#100228',
  },
  navBtn: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    minWidth: 120,
    alignItems: 'center',
  },
  nextBtn: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    backgroundColor: '#C407B9',
    minWidth: 120,
    alignItems: 'center',
  },
  navBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabledBtn: {
    opacity: 0.5,
  },
});

export default CourseLessonScreen;
