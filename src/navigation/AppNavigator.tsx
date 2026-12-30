import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Loading from '../components/Loading';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ShelfDetailScreen from '../screens/ShelfDetailScreen';
import ShelfFormScreen from '../screens/ShelfFormScreen';
import TabNavigator from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;

  return (
    <Stack.Navigator>
      {user ? (
        <>
          <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="ShelfDetail" component={ShelfDetailScreen} options={{ title: 'Raf Detayı' }} />
          <Stack.Screen name="ShelfForm" component={ShelfFormScreen} options={{ title: 'Raf Bilgileri' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Giriş' }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Kayıt Ol' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
