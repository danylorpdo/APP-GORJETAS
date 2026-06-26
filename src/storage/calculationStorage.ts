import AsyncStorage from '@react-native-async-storage/async-storage';

import { TipCalculation } from '../models/TipCalculation';

const STORAGE_KEY = '@tip_calculator:calculations';

export async function getCalculations(): Promise<TipCalculation[]> {
  try {
    const storedCalculations = await AsyncStorage.getItem(STORAGE_KEY);
    return storedCalculations ? JSON.parse(storedCalculations) : [];
  } catch (error) {
    console.error('Erro ao buscar cálculos no AsyncStorage:', error);
    return [];
  }
}

async function setCalculations(calculations: TipCalculation[]): Promise<void> {
  try {
    // O AsyncStorage salva textos, então a lista de objetos vira JSON.
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(calculations));
  } catch (error) {
    console.error('Erro ao salvar cálculos no AsyncStorage:', error);
    throw error;
  }
}

export async function saveCalculation(
  calculation: TipCalculation,
): Promise<void> {
  const calculations = await getCalculations();
  await setCalculations([calculation, ...calculations]);
}

export async function updateCalculation(
  calculation: TipCalculation,
): Promise<void> {
  const calculations = await getCalculations();
  const updatedCalculations = calculations.map((item) =>
    item.id === calculation.id ? calculation : item,
  );

  await setCalculations(updatedCalculations);
}

export async function deleteCalculation(id: string): Promise<void> {
  const calculations = await getCalculations();
  const remainingCalculations = calculations.filter((item) => item.id !== id);

  await setCalculations(remainingCalculations);
}
