import { StyleSheet, Text, View } from 'react-native';

type DetailRowProps = {
  label: string;
  value: string;
};

export default function DetailRow({ label, value }: DetailRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderBottomColor: '#35204F',
    borderBottomWidth: 1,
    gap: 4,
    paddingVertical: 14,
  },
  label: {
    color: '#BCAAE0',
    fontSize: 14,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
