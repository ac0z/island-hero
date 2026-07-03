import { StyleSheet, Text, View } from 'react-native';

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
  },
  label: {
    color: '#aeb6cf',
    fontSize: 15,
  },
  value: {
    color: '#f7d77a',
    fontSize: 16,
    fontWeight: '700',
  },
});
