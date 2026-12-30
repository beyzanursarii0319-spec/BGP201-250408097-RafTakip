import { Pressable, Text, View } from 'react-native';
import { COLORS, CRITICAL_LEVEL } from '../constants/theme';
import type { Shelf } from '../types';
import { styles } from './styles';

interface Props {
  shelf: Shelf;
  onPress?: () => void;
}

export default function ShelfCard({ shelf, onPress }: Props) {
  const color = shelf.level < CRITICAL_LEVEL ? COLORS.danger : COLORS.success;
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{shelf.name}</Text>
      <Text style={styles.muted}>{shelf.category} • Konum: {shelf.location}</Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${shelf.level}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.text, { color }]}>Doluluk: %{shelf.level}</Text>
    </Pressable>
  );
}
