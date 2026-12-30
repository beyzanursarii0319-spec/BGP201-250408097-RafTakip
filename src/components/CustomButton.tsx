import { ActivityIndicator, Pressable, Text } from 'react-native';
import { COLORS } from '../constants/theme';
import { styles } from './styles';

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  color?: string;
}

export default function CustomButton({ title, onPress, loading = false, color = COLORS.primary }: Props) {
  return (
    <Pressable style={[styles.button, { backgroundColor: color }]} onPress={onPress} disabled={loading}>
      {loading ? <ActivityIndicator color={COLORS.white} /> : <Text style={styles.buttonText}>{title}</Text>}
    </Pressable>
  );
}
