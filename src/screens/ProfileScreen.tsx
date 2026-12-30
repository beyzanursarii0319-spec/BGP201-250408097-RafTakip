import { Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import { styles } from '../components/styles';
import { COLORS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { logout } from '../services/auth';

export default function ProfileScreen() {
  const { user } = useAuth();
  return (
    <View style={[styles.screen, styles.content]}>
      <View style={styles.card}>
        <Text style={styles.title}>Profilim</Text>
        <Text style={styles.text}>{user?.email}</Text>
      </View>
      <CustomButton title="Güvenli Çıkış" color={COLORS.danger} onPress={logout} />
    </View>
  );
}
