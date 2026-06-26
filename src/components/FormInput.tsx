import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

type FormInputProps = TextInputProps & {
  label: string;
  error?: string;
};

export default function FormInput({
  label,
  error,
  style,
  ...inputProps
}: FormInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor="#8C7B9E"
        {...inputProps}
        style={[styles.input, error ? styles.inputError : null, style]}
      />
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
  input: {
    backgroundColor: '#211331',
    borderColor: '#4B2E71',
    borderRadius: 12,
    borderWidth: 1,
    color: '#FFFFFF',
    fontSize: 18,
    minHeight: 54,
    paddingHorizontal: 14,
  },
  inputError: {
    borderColor: '#FB7185',
  },
  error: {
    color: '#FDA4AF',
    fontSize: 13,
  },
});
