import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput from '../components/FormInput';
import { styles } from '../components/styles';
import { useShelves } from '../context/ShelfContext';
import type { RootStackParamList } from '../navigation/types';
import { fetchProduct } from '../services/api';
import { addShelf, updateShelf } from '../services/shelves';
import { Errors, validateShelf } from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'ShelfForm'>;

export default function ShelfFormScreen({ route, navigation }: Props) {
  const { shelves } = useShelves();
  const shelf = shelves.find((s) => s.id === route.params.shelfId);

  const [barcode, setBarcode] = useState(shelf?.barcode ?? '');
  const [name, setName] = useState(shelf?.name ?? '');
  const [category, setCategory] = useState(shelf?.category ?? '');
  const [location, setLocation] = useState(shelf?.location ?? '');
  const [level, setLevel] = useState(String(shelf?.level ?? 100));
  const [errors, setErrors] = useState<Errors>({});
  const [searching, setSearching] = useState(false);
  const [saving, setSaving] = useState(false);

  const findProduct = async () => {
    if (!/^\d{8,13}$/.test(barcode)) return setErrors({ barcode: 'Barkod 8-13 rakam olmalı.' });
    setSearching(true);
    setErrors({});
    try {
      const product = await fetchProduct(barcode);
      setName(product.name);
      setCategory(product.category);
    } catch (e) {
      setErrors({ barcode: e instanceof Error ? e.message : 'Ürün getirilemedi.' });
    } finally {
      setSearching(false);
    }
  };

  const save = async () => {
    const found = validateShelf(name, category, location, level);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    const input = { name: name.trim(), category: category.trim(), location: location.trim(), level: Number(level), barcode };
    try {
      if (shelf) await updateShelf(shelf.id, input);
      else await addShelf(input);
      navigation.goBack();
    } catch {
      setErrors({ general: 'Kayıt yapılamadı.' });
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <FormInput label="Barkod (isteğe bağlı)" value={barcode} onChangeText={setBarcode} keyboardType="number-pad" error={errors.barcode} />
      <CustomButton title="Barkoddan Ürün Getir" onPress={findProduct} loading={searching} />
      <FormInput label="Ürün adı" value={name} onChangeText={setName} error={errors.name} />
      <FormInput label="Kategori" value={category} onChangeText={setCategory} error={errors.category} />
      <FormInput label="Raf konumu (ör. B4)" value={location} onChangeText={setLocation} error={errors.location} />
      <FormInput label="Doluluk (%)" value={level} onChangeText={setLevel} keyboardType="number-pad" error={errors.level} />
      {errors.general ? <Text style={styles.error}>{errors.general}</Text> : null}
      <CustomButton title="Kaydet" onPress={save} loading={saving} />
    </ScrollView>
  );
}
