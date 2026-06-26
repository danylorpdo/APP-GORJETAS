import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import DetailRow from '../components/DetailRow';
import PrimaryButton from '../components/PrimaryButton';
import { TipCalculation } from '../models/TipCalculation';
import { RootStackParamList } from '../routes/AppNavigator';
import {
  deleteCalculation,
  getCalculations,
} from '../storage/calculationStorage';
import { formatCurrency, formatDateTime } from '../utils/formatters';

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

export default function DetailsScreen({
  navigation,
  route,
}: DetailsScreenProps) {
  const { calculationId } = route.params;
  const [calculation, setCalculation] = useState<TipCalculation | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadCalculation = useCallback(async () => {
    setIsLoading(true);
    const calculations = await getCalculations();
    const selectedCalculation = calculations.find(
      (item) => item.id === calculationId,
    );

    setCalculation(selectedCalculation ?? null);
    setIsLoading(false);
  }, [calculationId]);

  useFocusEffect(
    useCallback(() => {
      loadCalculation();
    }, [loadCalculation]),
  );

  function confirmDelete() {
    Alert.alert(
      'Excluir cálculo',
      'Tem certeza que deseja apagar esse cálculo do histórico?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: handleDelete,
        },
      ],
    );
  }

  async function handleDelete() {
    try {
      await deleteCalculation(calculationId);
      navigation.navigate('History');
    } catch {
      Alert.alert(
        'Erro ao excluir',
        'Não foi possível excluir o cálculo. Tente novamente.',
      );
    }
  }

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#C4B5FD" />
        <Text style={styles.centerText}>Carregando detalhes...</Text>
      </View>
    );
  }

  if (!calculation) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>Cálculo não encontrado</Text>
        <PrimaryButton
          title="Voltar ao histórico"
          onPress={() => navigation.navigate('History')}
        />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>Resumo do cálculo</Text>

        <DetailRow
          label="Valor da conta"
          value={formatCurrency(calculation.billValue)}
        />
        <DetailRow
          label="Percentual de gorjeta"
          value={`${calculation.tipPercent}%`}
        />
        <DetailRow
          label="Valor da gorjeta"
          value={formatCurrency(calculation.tipValue)}
        />
        <DetailRow
          label="Total final"
          value={formatCurrency(calculation.totalValue)}
        />

        {calculation.peopleCount ? (
          <DetailRow
            label="Número de pessoas"
            value={String(calculation.peopleCount)}
          />
        ) : null}

        {calculation.valuePerPerson ? (
          <DetailRow
            label="Valor por pessoa"
            value={formatCurrency(calculation.valuePerPerson)}
          />
        ) : null}

        <DetailRow
          label="Data e hora"
          value={formatDateTime(calculation.createdAt)}
        />
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          title="Editar"
          onPress={() =>
            navigation.navigate('Form', { calculationId: calculation.id })
          }
        />
        <PrimaryButton
          title="Excluir"
          variant="danger"
          onPress={confirmDelete}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: '#140820',
    flexGrow: 1,
    gap: 18,
    padding: 20,
    paddingBottom: 36,
  },
  card: {
    backgroundColor: '#211331',
    borderColor: '#3D255C',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 6,
  },
  actions: {
    gap: 12,
  },
  center: {
    alignItems: 'center',
    backgroundColor: '#140820',
    flex: 1,
    gap: 14,
    justifyContent: 'center',
    padding: 24,
  },
  centerText: {
    color: '#C9B8EA',
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
});
