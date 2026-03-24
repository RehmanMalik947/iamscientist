import React from 'react';
import RootNavigator from './src/navigations/RootNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { AuthProvider } from './src/contexts/AuthContext';

const App = () => {
  return (
    <NavigationContainer>
      <SafeAreaProvider>
        <AuthProvider>
          <RootNavigator />
          <Toast />
        </AuthProvider>
      </SafeAreaProvider>
    </NavigationContainer>
  );
};

export default App;
