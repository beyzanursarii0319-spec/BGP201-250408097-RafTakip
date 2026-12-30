import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import CustomButton from '../components/CustomButton';
import ShelfCard from '../components/ShelfCard';
import { styles } from '../components/styles';
import { COLORS } from '../constants/theme';
import { useShelves } from '../context/ShelfContext';
import type { RootStackParamList } from '../navigation/types';
import { deleteShelf, updateShelf } from '../services/shelves';

type Props = NativeStackScreenProps<RootStackParamList, 'ShelfDetail'>;

export default function ShelfDetailScreen({ route, navigation }: Props) {
  const { shelves } = useShelves();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');
  const shelf = shelves.find((s) => s.id === route.params.shelfId);
  if (!shelf) return <Text style={styles.empty}>Raf bulunamadı.</Text>;

  const refill = async () => {
    const { id, ...data } = shelf;
    try {
      await updateShelf(id, { ...data, level: 100 }, 'refilled');
    } catch {
      setError('Güncelleme yapılamadı.');
    }
  };

  const remove = async () => {
    if (!confirm) return setConfirm(true);
    try {
      navigation.goBack();
      await deleteShelf(shelf);
    } catch {
      setError('Silme yapılamadı.');
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ShelfCard shelf={shelf} />
      <Text style={styles.muted}>Barkod: {shelf.barcode || '-'}</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <CustomButton title="Dolum Yapıldı" color={COLORS.success} onPress={refill} />
      <CustomButton title="Düzenle" onPress={() => navigation.navigate('ShelfForm', { shelfId: shelf.id })} />
      <CustomButton title={confirm ? 'Silmeyi onaylamak için tekrar dokunun' : 'Rafı Sil'} color={COLORS.danger} onPress={remove} />
    </ScrollView>
  );
}
