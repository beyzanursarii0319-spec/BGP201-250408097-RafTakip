import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import Loading from '../components/Loading';
import ShelfCard from '../components/ShelfCard';
import { styles } from '../components/styles';
import { CRITICAL_LEVEL } from '../constants/theme';
import { useShelves } from '../context/ShelfContext';
import type { RootStackParamList, TabParamList } from '../navigation/types';

type Props = CompositeScreenProps<BottomTabScreenProps<TabParamList, 'Home'>, NativeStackScreenProps<RootStackParamList>>;

export default function HomeScreen({ navigation }: Props) {
  const { shelves, loading, error } = useShelves();
  if (loading) return <Loading />;
  const critical = shelves.filter((s) => s.level < CRITICAL_LEVEL).sort((a, b) => a.level - b.level);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.card}>
        <Text style={styles.text}>Toplam raf</Text>
        <Text style={styles.big}>{shelves.length}</Text>
        <Text style={styles.text}>Kritik raf: {critical.length}</Text>
      </View>
      <CustomButton title="+ Yeni Raf Ekle" onPress={() => navigation.navigate('ShelfForm', {})} />
      <Text style={styles.title}>Kritik Uyarılar</Text>
      {critical.length === 0 ? <Text style={styles.empty}>Kritik seviyede raf yok.</Text> : null}
      {critical.map((s) => (
        <ShelfCard key={s.id} shelf={s} onPress={() => navigation.navigate('ShelfDetail', { shelfId: s.id })} />
      ))}
    </ScrollView>
  );
}
