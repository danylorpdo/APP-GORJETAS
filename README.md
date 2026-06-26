# Calculadora de Gorjetas com Histórico

Aplicativo mobile feito em React Native com Expo para calcular gorjetas, dividir o total por pessoa e manter um histórico local dos cálculos.

## Tecnologias usadas

* React Native com Expo;
* TypeScript;
* React Navigation;
* AsyncStorage;
* StyleSheet do React Native.

## Como instalar as dependências

```bash
npm install
```

## Como rodar com Expo

```bash
npm start
```

Depois de iniciar o Expo, abra o QR Code com o aplicativo Expo Go no iPhone.

## Como testar no iPhone com Expo Go

1. Instale o Expo Go pela App Store.
2. Rode `npm start` no projeto.
3. Escaneie o QR Code mostrado no terminal ou no navegador.
4. Teste criar, visualizar, editar e excluir cálculos.
5. Feche e abra o app novamente para conferir se o histórico continua salvo.

## Funcionalidades implementadas

* Criar um cálculo de gorjeta;
* Listar cálculos no histórico;
* Ver detalhes de um cálculo;
* Editar valor da conta, percentual e número de pessoas;
* Excluir um cálculo com confirmação;
* Persistir os dados localmente com AsyncStorage;
* Validar campos obrigatórios e valores maiores que zero.

## Onde está cada parte do CRUD

* Create: `src/screens/FormScreen.tsx`, usando `saveCalculation()`.
* Read: `src/screens/HistoryScreen.tsx` e `src/screens/DetailsScreen.tsx`, usando `getCalculations()`.
* Update: `src/screens/FormScreen.tsx`, usando `updateCalculation()`.
* Delete: `src/screens/DetailsScreen.tsx`, usando `deleteCalculation()` com `Alert.alert`.

## Persistência

A persistência fica em `src/storage/calculationStorage.ts`. Os cálculos são salvos no AsyncStorage usando a chave fixa `@tip_calculator:calculations`.

## Arquivos importantes para a defesa

* `src/models/TipCalculation.ts`: mostra o modelo de dados.
* `src/utils/tipCalculator.ts`: mostra a fórmula da gorjeta.
* `src/storage/calculationStorage.ts`: mostra a persistência com AsyncStorage.
* `src/screens/FormScreen.tsx`: mostra validação, criação e edição.
* `src/screens/HistoryScreen.tsx`: mostra a listagem com `FlatList`.
* `src/screens/DetailsScreen.tsx`: mostra detalhes e exclusão com confirmação.
* `DECISOES.md`: explica decisões do projeto.
* `MAPEAMENTO.md`: mostra a hierarquia de componentes.
* `ESTADO.md`: mostra onde ficam os estados principais.

## Pontos para entender antes de apresentar

* Como a função `calculateTip()` calcula gorjeta, total e valor por pessoa.
* Como o AsyncStorage salva uma lista em JSON.
* Como o `calculationId` é passado entre as telas.
* Como o mesmo formulário serve para criar e editar.
* Como as validações impedem valores vazios ou menores/iguais a zero.
* Como o `Alert.alert` confirma antes de excluir.

## Sugestão de commits

1. `chore: cria projeto React Native com Expo`
2. `docs: adiciona planejamento inicial do app`
3. `feat: configura navegação entre telas`
4. `feat: cria tela de histórico`
5. `feat: cria formulário de cálculo`
6. `feat: adiciona cálculo de gorjeta`
7. `feat: adiciona persistência com AsyncStorage`
8. `feat: implementa detalhes edição e exclusão`
9. `docs: adiciona decisões de projeto e plano de estado`
10. `style: ajusta layout visual do aplicativo`
