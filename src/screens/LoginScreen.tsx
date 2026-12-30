import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import AuthForm from '../components/AuthForm';
import { styles } from '../components/styles';
import type { RootStackParamList } from '../navigation/types';
import { login } from '../services/auth';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  return (
    <AuthForm title="Raf Takip’e Hoş Geldiniz" buttonText="Giriş Yap" onSubmit={login}>
      <Text style={styles.text} onPress={() => navigation.navigate('Register')}>
        Hesabınız yok mu? Kayıt olun
      </Text>
    </AuthForm>
  );
}
