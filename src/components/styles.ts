import { StyleSheet } from 'react-native';
import { COLORS, FONT, SPACING } from '../constants/theme';

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.m, gap: SPACING.s },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: SPACING.m, borderWidth: 1, borderColor: COLORS.border, gap: SPACING.s },
  title: { fontSize: FONT.title, fontWeight: 'bold', color: COLORS.text },
  big: { fontSize: FONT.big, fontWeight: 'bold', color: COLORS.primary },
  text: { fontSize: FONT.body, color: COLORS.text },
  muted: { fontSize: FONT.small, color: COLORS.muted },
  empty: { textAlign: 'center', marginTop: SPACING.l, color: COLORS.muted },
  error: { fontSize: FONT.small, color: COLORS.danger },
  input: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, padding: 12, fontSize: FONT.body, color: COLORS.text },
  button: { backgroundColor: COLORS.primary, borderRadius: 12, padding: 14, alignItems: 'center' },
  buttonText: { color: COLORS.white, fontWeight: 'bold', fontSize: FONT.body },
  track: { height: 8, borderRadius: 4, backgroundColor: COLORS.border, overflow: 'hidden' },
  fill: { height: 8 },
});
