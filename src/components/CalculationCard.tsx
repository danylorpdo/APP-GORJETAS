import { Pressable, StyleSheet, Text, View } from 'react-native';

import { TipCalculation } from '../models/TipCalculation';
import { formatCurrency, formatDateTime } from '../utils/formatters';

type CalculationCardProps = {
  calculation: TipCalculation;
  onPress: () => void;
};

export default function CalculationCard({
  calculation,
  onPress,
}: CalculationCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <Text style={styles.date}>{formatDateTime(calculation.createdAt)}</Text>
        <Text style={styles.percent}>{calculation.tipPercent}%</Text>
      </View>

      <View style={styles.values}>
        <View>
          <Text style={styles.label}>Conta</Text>
          <Text style={styles.value}>{formatCurrency(calculation.billValue)}</Text>
        </View>
        <View style={styles.totalBox}>
          <Text style={styles.label}>Total</Text>
          <Text style={styles.total}>
            {formatCurrency(calculation.totalValue)}
          </Text>
        </View>
      </View>

      {calculation.valuePerPerson ? (
        <Text style={styles.people}>
          {formatCurrency(calculation.valuePerPerson)} por pessoa
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#211331',
    borderColor: '#3D255C',
    borderRadius: 16,
    borderWidth: 1,
    gap: 14,
    padding: 16,
  },
  pressed: {
    opacity: 0.85,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    color: '#C9B8EA',
    fontSize: 13,
  },
  percent: {
    backgroundColor: '#8B5CF6',
    borderRadius: 999,
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  values: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: '#BCAAE0',
    fontSize: 13,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  totalBox: {
    alignItems: 'flex-end',
  },
  total: {
    color: '#C4B5FD',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 4,
  },
  people: {
    color: '#E9D5FF',
    fontSize: 14,
  },
});
