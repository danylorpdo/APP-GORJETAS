# Mapeamento de componentes

```text
App
└── AppNavigator
    ├── HistoryScreen
    │   ├── CalculationCard
    │   └── PrimaryButton
    ├── FormScreen
    │   ├── FormInput
    │   ├── PercentSelector
    │   └── PrimaryButton
    └── DetailsScreen
        ├── DetailRow
        ├── PrimaryButton
        └── Botão de exclusão
```

## Função de cada parte

`App`: ponto inicial do app. Ele carrega o provedor de área segura e o navegador principal.

`AppNavigator`: configura a navegação entre as telas de Histórico, Formulário e Detalhes usando React Navigation.

`HistoryScreen`: mostra o título do app, o botão para criar um novo cálculo e a lista de cálculos salvos com `FlatList`.

`CalculationCard`: mostra um cálculo salvo dentro do histórico, incluindo data/hora, valor da conta, percentual, total e valor por pessoa quando existir.

`FormScreen`: tela usada tanto para criar quanto para editar um cálculo. Ela valida os campos, calcula os valores e salva no AsyncStorage.

`FormInput`: componente reutilizável para campos de texto do formulário, com label e mensagem de erro.

`PercentSelector`: mostra os botões de percentual 10%, 15% e 20%.

`DetailsScreen`: mostra todos os dados de um cálculo específico e oferece ações de editar e excluir.

`DetailRow`: componente simples para exibir uma linha de informação na tela de detalhes.

`PrimaryButton`: botão reutilizável usado nas ações principais, secundárias e de exclusão.
