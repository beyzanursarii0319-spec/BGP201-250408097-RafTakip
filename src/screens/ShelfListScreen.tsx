import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import Loading from '../components/Loading';
import ShelfCard from '../components/ShelfCard';
import { styles } from '../components/styles';
import { COLORS, CRITICAL_LEVEL } from '../constants/theme';
import { useShelves } from '../context/ShelfContext';
import type { RootStackParamList, TabParamList } from '../navigation/types';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, 'Shelves'>, NativeStackScreenProps<RootStackParamList>>;

export default function ShelfListScreen({ navigation }: Props) {
  const { shelves, loading, error } = useShelves();
  const [search, setSearch] = useState('');
  const [onlyCritical, setOnlyCritical] = useState(false);
  if (loading) return <Loading />;

  const term = search.trim().toLocaleLowerCase('tr');
  const data = shelves.filter(
    (s) =>
      `${s.name} ${s.category} ${s.location}`.toLocaleLowerCase('tr').includes(term) &&
      (!onlyCritical || s.level < CRITICAL_LEVEL),
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={styles.content}>
            <TextInput style={styles.input} placeholder="Ürün, kategori veya konum ara" placeholderTextColor={COLORS.muted} value={search} onChangeText={setSearch} />
            <CustomButton title={onlyCritical ? 'Tüm rafları göster' : 'Sadece kritik rafları göster'} onPress={() => setOnlyCritical(!onlyCritical)} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>Raf bulunamadı.</Text>}
        renderItem={({ item }) => (
          <ShelfCard shelf={item} onPress={() => navigation.navigate('ShelfDetail', { shelfId: item.id })} />
        )}
      />
    </View>
  );
}
