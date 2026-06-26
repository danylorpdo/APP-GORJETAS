# Estado do aplicativo

| Dado | Local no código | Como é atualizado |
| --- | --- | --- |
| Lista de cálculos | `src/screens/HistoryScreen.tsx` | Carregada com `getCalculations()` sempre que a tela recebe foco. |
| Valor da conta | `src/screens/FormScreen.tsx` | Atualizado pelo campo `FormInput` de valor da conta. |
| Percentual | `src/screens/FormScreen.tsx` | Atualizado ao tocar em uma opção do `PercentSelector`. |
| Número de pessoas | `src/screens/FormScreen.tsx` | Atualizado pelo campo opcional de pessoas. |
| Item selecionado | `src/screens/DetailsScreen.tsx` e `src/screens/FormScreen.tsx` | Identificado pelo parâmetro de navegação `calculationId`. |
| Histórico salvo | `src/storage/calculationStorage.ts` | Salvo, atualizado e removido no AsyncStorage usando uma lista JSON. |
| Mensagens de erro | `src/screens/FormScreen.tsx` | Atualizadas pela função `validateForm()` antes de salvar. |
| Prévia do cálculo | `src/screens/FormScreen.tsx` | Recalculada com `calculateTip()` quando valor, percentual ou pessoas mudam. |
| Indicador de carregamento | `src/screens/HistoryScreen.tsx`, `src/screens/DetailsScreen.tsx` e `src/screens/FormScreen.tsx` | Ativado enquanto dados são carregados ou salvos. |

## Observação

O app usa estado local com `useState` porque os dados são simples e ficam concentrados em poucas telas. Não foi necessário usar Redux, Context API ou outra solução mais complexa.
