import { useEffect, useState } from 'react';
import { SectionList, Text, View } from 'react-native';
import Loading from '../components/Loading';
import { styles } from '../components/styles';
import { listenLogs } from '../services/shelves';
import type { LogType, ShelfLog } from '../types';

const LABELS: Record<LogType, string> = { added: 'Eklendi', updated: 'Güncellendi', refilled: 'Dolum yapıldı', deleted: 'Silindi' };

export default function LogsScreen() {
  const [logs, setLogs] = useState<ShelfLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(
    () =>
      listenLogs(
        (items) => {
          setLogs(items);
          setLoading(false);
        },
        () => {
          setError('Geçmiş yüklenemedi.');
          setLoading(false);
        },
      ),
    [],
  );

  if (loading) return <Loading />;

  const days = [...new Set(logs.map((l) => l.createdAt.toLocaleDateString('tr-TR')))];
  const sections = days.map((day) => ({ title: day, data: logs.filter((l) => l.createdAt.toLocaleDateString('tr-TR') === day) }));

  return (
    <SectionList
      style={styles.screen}
      contentContainerStyle={styles.content}
      sections={sections}
      keyExtractor={(item) => item.id}
      renderSectionHeader={({ section }) => <Text style={styles.title}>{section.title}</Text>}
      ListEmptyComponent={<Text style={styles.empty}>{error || 'Henüz işlem yok.'}</Text>}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.text}>{item.shelfName} – {LABELS[item.type]} (%{item.level})</Text>
          <Text style={styles.muted}>{item.staff}</Text>
        </View>
      )}
    />
  );
}
