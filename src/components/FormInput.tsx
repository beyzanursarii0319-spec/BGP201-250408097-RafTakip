import { Text, TextInput, TextInputProps, View } from 'react-native';
import { COLORS } from '../constants/theme';
import { styles } from './styles';

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

export default function FormInput({ label, error, ...rest }: Props) {
  return (
    <View>
      <Text style={styles.muted}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor={COLORS.muted} {...rest} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
