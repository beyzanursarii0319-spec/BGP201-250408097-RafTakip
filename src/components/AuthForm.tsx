import { ReactNode, useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { Errors, validateAuth } from '../utils/validation';
import CustomButton from './CustomButton';
import FormInput from './FormInput';
import { styles } from './styles';

interface Props {
  title: string;
  buttonText: string;
  onSubmit: (email: string, password: string) => Promise<unknown>;
  children?: ReactNode;
}

export default function AuthForm({ title, buttonText, onSubmit, children }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const found = validateAuth(email, password);
    setErrors(found);
    if (Object.keys(found).length) return;
    setLoading(true);
    try {
      await onSubmit(email, password);
    } catch {
      setErrors({ general: 'İşlem başarısız. Bilgilerinizi ve internet bağlantınızı kontrol edin.' });
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{title}</Text>
      <FormInput label="E-posta" value={email} onChangeText={setEmail} error={errors.email} autoCapitalize="none" keyboardType="email-address" />
      <FormInput label="Şifre" value={password} onChangeText={setPassword} error={errors.password} secureTextEntry />
      {errors.general ? <Text style={styles.error}>{errors.general}</Text> : null}
      <CustomButton title={buttonText} onPress={submit} loading={loading} />
      {children}
    </ScrollView>
  );
}
