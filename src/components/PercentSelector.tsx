import { Pressable, StyleSheet, Text, View } from 'react-native';

const PERCENT_OPTIONS = [10, 15, 20];

type PercentSelectorProps = {
  selectedPercent?: number;
  onSelect: (percent: number) => void;
  error?: string;
};

export default function PercentSelector({
  selectedPercent,
  onSelect,
  error,
}: PercentSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Percentual da gorjeta</Text>
      <View style={styles.options}>
        {PERCENT_OPTIONS.map((percent) => {
          const isSelected = selectedPercent === percent;

          return (
            <Pressable
              key={percent}
              onPress={() => onSelect(percent)}
              style={({ pressed }) => [
                styles.option,
                isSelected && styles.optionSelected,
                pressed && styles.optionPressed,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.optionTextSelected,
                ]}
              >
                {percent}%
              </Text>
            </Pressable>
          );
        })}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    color: '#F8F4FF',
    fontSize: 15,
    fontWeight: '700',
  },
  options: {
    flexDirection: 'row',
    gap: 10,
  },
  option: {
    alignItems: 'center',
    backgroundColor: '#211331',
    borderColor: '#4B2E71',
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 14,
  },
  optionSelected: {
    backgroundColor: '#8B5CF6',
    borderColor: '#A78BFA',
  },
  optionPressed: {
    opacity: 0.82,
  },
  optionText: {
    color: '#D8C9F5',
    fontSize: 16,
    fontWeight: '700',
  },
  optionTextSelected: {
    color: '#FFFFFF',
  },
  error: {
    color: '#FDA4AF',
    fontSize: 13,
  },
});
