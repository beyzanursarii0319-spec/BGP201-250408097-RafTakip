import { ActivityIndicator, View } from 'react-native';
import { COLORS } from '../constants/theme';
import { styles } from './styles';

export default function Loading() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
}
