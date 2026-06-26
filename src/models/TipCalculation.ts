export interface TipCalculation {
  id: string;
  billValue: number;
  tipPercent: number;
  peopleCount?: number;
  tipValue: number;
  totalValue: number;
  valuePerPerson?: number;
  createdAt: string;
}
