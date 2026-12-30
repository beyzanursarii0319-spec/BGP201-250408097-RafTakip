import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { ShelfProvider } from './src/context/ShelfContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ShelfProvider>
          <NavigationContainer>
            <StatusBar style="dark" />
            <AppNavigator />
          </NavigationContainer>
        </ShelfProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
