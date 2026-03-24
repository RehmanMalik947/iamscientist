import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../../constants/theme';

const AIDumpsScreen = () => {
  const dumpsData = [
    {
      sr: 1,
      grade: '1 to 2',
      driveLink:
        'https://drive.google.com/uc?export=download&id=1eINz6sE90g8vDaAijZDJVC2j2tZKPw1Z',
    },
    {
      sr: 2,
      grade: '3 to 4',
      driveLink:
        'https://drive.google.com/uc?export=download&id=1a8Gs0eahBUzzn3Fwi58MXMqy_Eg9DBf9',
    },
    {
      sr: 3,
      grade: '5 to 6',
      driveLink:
        'https://drive.google.com/uc?export=download&id=1s4b-_kcTNNX3Ys9m5ezprjz2YCFGSU1p',
    },
    {
      sr: 4,
      grade: '7 to 8',
      driveLink:
        'https://drive.google.com/uc?export=download&id=14ntZ3XGAOtBXUBq6roe6UfFLZ-rt8ATn',
    },
    {
      sr: 5,
      grade: '9 to 10',
      driveLink:
        'https://drive.google.com/uc?export=download&id=1Ao46S22nM_zffsaHTTK87R5zkWhmPoLP',
    },
    {
      sr: 6,
      grade: '11 to 12',
      driveLink:
        'https://drive.google.com/uc?export=download&id=1ynZUcxX5JmOiJbJw69cZpekAhkYPLVwj',
    },
  ];

  const handleDownload = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert(
        'Error',
        'An error occurred while trying to open the download link.',
      );
      console.error(error);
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
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>All AI Dumps</Text>
            <Text style={styles.subHeader}>Discover Your AI Dumps</Text>
          </View>

          {/* Table Container with Gradient Border */}
          <View style={styles.tableBorderWrapper}>
            <LinearGradient
              colors={['#018BE4', '#AD67DE', '#DC52D1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.tableGradientBorder}
            >
              <View style={styles.tableInner}>
                {/* Table Header Row */}
                <View
                  style={[
                    styles.tableHeaderRow,
                    { backgroundColor: COLORS.ButtonBackground },
                  ]}
                >
                  <Text style={[styles.headerText, styles.flex05]}>Sr.</Text>
                  <Text style={[styles.headerText, styles.flex15]}>Grade</Text>
                  <Text style={[styles.headerText, styles.flex1]}>Actions</Text>
                </View>

                {/* Data Rows */}
                {dumpsData.map((item, index) => (
                  <View
                    key={item.sr}
                    style={[
                      styles.row,
                      index === dumpsData.length - 1 && styles.lastRow,
                    ]}
                  >
                    <Text style={[styles.rowText, styles.flex05]}>
                      {item.sr}
                    </Text>
                    <Text style={[styles.rowText, styles.flex15]}>
                      {item.grade}
                    </Text>
                    <View style={styles.flex1Center}>
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => handleDownload(item.driveLink)}
                      >
                        <View
                          style={[
                            styles.downloadButton,
                            { backgroundColor: COLORS.ButtonBackground },
                          ]}
                        >
                          <Text style={styles.downloadButtonText}>
                            Download
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            </LinearGradient>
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
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 32,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subHeader: {
    fontSize: 22,
    color: '#D461E3',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tableBorderWrapper: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  tableGradientBorder: {
    padding: 1.5,
    borderRadius: 12,
  },
  tableInner: {
    backgroundColor: 'rgba(16, 2, 40, 0.95)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  tableHeaderRow: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 20,
    paddingHorizontal: 15,
    alignItems: 'center',
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(173, 103, 222, 0.3)',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  downloadButton: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadButtonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
  flex05: {
    flex: 0.5,
  },
  flex15: {
    flex: 1.5,
  },
  flex1: {
    flex: 1,
  },
  flex1Center: {
    flex: 1,
    alignItems: 'center',
  },
});

export default AIDumpsScreen;
