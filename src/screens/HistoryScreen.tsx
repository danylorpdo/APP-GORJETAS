import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import CalculationCard from '../components/CalculationCard';
import PrimaryButton from '../components/PrimaryButton';
import { TipCalculation } from '../models/TipCalculation';
import { RootStackParamList } from '../routes/AppNavigator';
import { getCalculations } from '../storage/calculationStorage';

type HistoryScreenProps = NativeStackScreenProps<RootStackParamList, 'History'>;

export default function HistoryScreen({ navigation }: HistoryScreenProps) {
  const [calculations, setCalculations] = useState<TipCalculation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadCalculations = useCallback(async () => {
    setIsLoading(true);
    const storedCalculations = await getCalculations();
    setCalculations(storedCalculations);
    setIsLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCalculations();
    }, [loadCalculations]),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Calculadora de Gorjetas</Text>
          <Text style={styles.subtitle}>
            Histórico de contas, gorjetas e divisão por pessoa.
          </Text>
        </View>

        <PrimaryButton
          title="Criar novo cálculo"
          onPress={() => navigation.navigate('Form')}
        />

        {isLoading ? (
          <View style={styles.loading}>
            <ActivityIndicator color="#C4B5FD" />
            <Text style={styles.loadingText}>Carregando histórico...</Text>
          </View>
        ) : (
          <FlatList
            data={calculations}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[
              styles.list,
              calculations.length === 0 && styles.emptyList,
            ]}
            renderItem={({ item }) => (
              <CalculationCard
                calculation={item}
                onPress={() =>
                  navigation.navigate('Details', { calculationId: item.id })
                }
              />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              <View style={styles.empty}>
                <Text style={styles.emptyTitle}>Nenhum cálculo salvo ainda</Text>
                <Text style={styles.emptyText}>
                  Toque em "Criar novo cálculo" para salvar a primeira gorjeta.
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#140820',
    flex: 1,
  },
  container: {
    flex: 1,
    gap: 18,
    padding: 20,
  },
  header: {
    gap: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    color: '#C9B8EA',
    fontSize: 15,
    lineHeight: 22,
  },
  loading: {
    alignItems: 'center',
    flex: 1,
    gap: 10,
    justifyContent: 'center',
  },
  loadingText: {
    color: '#C9B8EA',
  },
  list: {
    paddingBottom: 24,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  separator: {
    height: 12,
  },
  empty: {
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  emptyText: {
    color: '#C9B8EA',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});
