type CalculateTipParams = {
  billValue: number;
  tipPercent: number;
  peopleCount?: number;
};

type CalculateTipResult = {
  tipValue: number;
  totalValue: number;
  valuePerPerson?: number;
};

const roundToCents = (value: number) => Number(value.toFixed(2));

export function calculateTip({
  billValue,
  tipPercent,
  peopleCount,
}: CalculateTipParams): CalculateTipResult {
  // Fórmula principal: a gorjeta é o valor da conta multiplicado pelo percentual.
  const tipValue = billValue * (tipPercent / 100);
  const totalValue = billValue + tipValue;
  const valuePerPerson = peopleCount ? totalValue / peopleCount : undefined;

  return {
    tipValue: roundToCents(tipValue),
    totalValue: roundToCents(totalValue),
    valuePerPerson:
      valuePerPerson === undefined ? undefined : roundToCents(valuePerPerson),
  };
}
