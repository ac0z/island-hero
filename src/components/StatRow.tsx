import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

type StatRowProps = {
  label: string;
  value: string | number;
};

export function StatRow({ label, value }: StatRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    backgroundColor: 'rgba(7, 13, 32, 0.48)',
    borderColor: 'rgba(84, 213, 253, 0.12)',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  value: {
    color: colors.goldLight,
    fontSize: 16,
    fontWeight: '900',
  },
});
