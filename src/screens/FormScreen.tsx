import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import FormInput from '../components/FormInput';
import PercentSelector from '../components/PercentSelector';
import PrimaryButton from '../components/PrimaryButton';
import { TipCalculation } from '../models/TipCalculation';
import { RootStackParamList } from '../routes/AppNavigator';
import {
  getCalculations,
  saveCalculation,
  updateCalculation,
} from '../storage/calculationStorage';
import { formatCurrency } from '../utils/formatters';
import { calculateTip } from '../utils/tipCalculator';

type FormScreenProps = NativeStackScreenProps<RootStackParamList, 'Form'>;

type FormErrors = {
  billValue?: string;
  tipPercent?: string;
  peopleCount?: string;
};

const parseNumberInput = (value: string) => Number(value.replace(',', '.'));

export default function FormScreen({ navigation, route }: FormScreenProps) {
  const calculationId = route.params?.calculationId;
  const isEditing = Boolean(calculationId);

  const [originalCalculation, setOriginalCalculation] =
    useState<TipCalculation | null>(null);
  const [billValue, setBillValue] = useState('');
  const [tipPercent, setTipPercent] = useState<number | undefined>();
  const [peopleCount, setPeopleCount] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function loadCalculationForEdit() {
      if (!calculationId) {
        return;
      }

      const calculations = await getCalculations();
      const selectedCalculation = calculations.find(
        (item) => item.id === calculationId,
      );

      if (!selectedCalculation) {
        Alert.alert('Registro não encontrado', 'Esse cálculo não existe mais.');
        navigation.navigate('History');
        return;
      }

      setOriginalCalculation(selectedCalculation);
      setBillValue(String(selectedCalculation.billValue).replace('.', ','));
      setTipPercent(selectedCalculation.tipPercent);
      setPeopleCount(
        selectedCalculation.peopleCount
          ? String(selectedCalculation.peopleCount)
          : '',
      );
    }

    loadCalculationForEdit();
  }, [calculationId, navigation]);

  const preview = useMemo(() => {
    const parsedBillValue = parseNumberInput(billValue);
    const parsedPeopleCount = peopleCount.trim()
      ? parseNumberInput(peopleCount)
      : undefined;

    if (
      !tipPercent ||
      Number.isNaN(parsedBillValue) ||
      parsedBillValue <= 0 ||
      (parsedPeopleCount !== undefined &&
        (Number.isNaN(parsedPeopleCount) || parsedPeopleCount <= 0))
    ) {
      return null;
    }

    return calculateTip({
      billValue: parsedBillValue,
      tipPercent,
      peopleCount: parsedPeopleCount,
    });
  }, [billValue, peopleCount, tipPercent]);

  function validateForm(): boolean {
    const nextErrors: FormErrors = {};
    const parsedBillValue = parseNumberInput(billValue);
    const parsedPeopleCount = peopleCount.trim()
      ? parseNumberInput(peopleCount)
      : undefined;

    // Validações simples para impedir registros vazios ou com valores inválidos.
    if (!billValue.trim()) {
      nextErrors.billValue = 'Informe o valor da conta.';
    } else if (Number.isNaN(parsedBillValue) || parsedBillValue <= 0) {
      nextErrors.billValue = 'O valor da conta precisa ser maior que zero.';
    }

    if (!tipPercent) {
      nextErrors.tipPercent = 'Escolha um percentual de gorjeta.';
    }

    if (
      peopleCount.trim() &&
      (parsedPeopleCount === undefined ||
        Number.isNaN(parsedPeopleCount) ||
        parsedPeopleCount <= 0)
    ) {
      nextErrors.peopleCount =
        'O número de pessoas precisa ser maior que zero.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSave() {
    if (!validateForm() || !tipPercent) {
      return;
    }

    const parsedBillValue = parseNumberInput(billValue);
    const parsedPeopleCount = peopleCount.trim()
      ? parseNumberInput(peopleCount)
      : undefined;

    const calculatedValues = calculateTip({
      billValue: parsedBillValue,
      tipPercent,
      peopleCount: parsedPeopleCount,
    });

    const calculation: TipCalculation = {
      id: originalCalculation?.id ?? String(Date.now()),
      billValue: parsedBillValue,
      tipPercent,
      peopleCount: parsedPeopleCount,
      createdAt: originalCalculation?.createdAt ?? new Date().toISOString(),
      ...calculatedValues,
    };

    try {
      setIsSaving(true);

      if (isEditing) {
        await updateCalculation(calculation);
      } else {
        await saveCalculation(calculation);
      }

      navigation.navigate('History');
    } catch {
      Alert.alert(
        'Erro ao salvar',
        'Não foi possível salvar o cálculo. Tente novamente.',
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardView}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.intro}>
          <Text style={styles.title}>
            {isEditing ? 'Editar gorjeta' : 'Nova gorjeta'}
          </Text>
          <Text style={styles.subtitle}>
            Preencha os dados da conta e salve o resultado no histórico.
          </Text>
        </View>

        <FormInput
          label="Valor da conta"
          value={billValue}
          onChangeText={setBillValue}
          placeholder="Ex.: 120,50"
          keyboardType="decimal-pad"
          error={errors.billValue}
        />

        <PercentSelector
          selectedPercent={tipPercent}
          onSelect={setTipPercent}
          error={errors.tipPercent}
        />

        <FormInput
          label="Número de pessoas (opcional)"
          value={peopleCount}
          onChangeText={setPeopleCount}
          placeholder="Ex.: 2"
          keyboardType="number-pad"
          error={errors.peopleCount}
        />

        {preview ? (
          <View style={styles.preview}>
            <Text style={styles.previewTitle}>Prévia do cálculo</Text>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Gorjeta</Text>
              <Text style={styles.previewValue}>
                {formatCurrency(preview.tipValue)}
              </Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Total final</Text>
              <Text style={styles.previewTotal}>
                {formatCurrency(preview.totalValue)}
              </Text>
            </View>
            {preview.valuePerPerson ? (
              <View style={styles.previewRow}>
                <Text style={styles.previewLabel}>Por pessoa</Text>
                <Text style={styles.previewValue}>
                  {formatCurrency(preview.valuePerPerson)}
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}

        <PrimaryButton
          title={isEditing ? 'Salvar alterações' : 'Salvar cálculo'}
          onPress={handleSave}
          loading={isSaving}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    backgroundColor: '#140820',
    flex: 1,
  },
  content: {
    gap: 18,
    padding: 20,
    paddingBottom: 36,
  },
  intro: {
    gap: 6,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
  },
  subtitle: {
    color: '#C9B8EA',
    fontSize: 15,
    lineHeight: 22,
  },
  preview: {
    backgroundColor: '#211331',
    borderColor: '#3D255C',
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  previewTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  previewRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  previewLabel: {
    color: '#C9B8EA',
    fontSize: 15,
  },
  previewValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  previewTotal: {
    color: '#C4B5FD',
    fontSize: 20,
    fontWeight: '900',
  },
});
