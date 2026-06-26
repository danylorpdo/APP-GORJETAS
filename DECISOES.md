# Decisões de projeto - Calculadora de Gorjetas com Histórico

## Tecnologia escolhida

* [ ] Nativo (Kotlin)
* [x] Híbrido (React Native com Expo)

Escolhi React Native com Expo porque é uma opção mais leve para meu computador do que Android Studio, permite desenvolver mais rápido, roda no iPhone com Expo Go e atende aos requisitos da avaliação. O projeto também usa TypeScript para deixar os tipos dos dados mais claros.

## Persistência escolhida

Usei AsyncStorage porque o app salva apenas dados simples e locais, como valor da conta, percentual da gorjeta, total, quantidade de pessoas e data/hora. Esses dados são convertidos para JSON antes de serem salvos e continuam no aparelho mesmo depois de fechar e abrir o app novamente.

## Estrutura de navegação

O app tem 3 telas principais:

* Histórico;
* Formulário de criação/edição;
* Detalhes.

A navegação foi feita com React Navigation. A tela de Histórico abre a tela de Formulário sem parâmetros quando o usuário quer criar um cálculo novo. Quando o usuário toca em um item salvo, a tela de Histórico envia o `calculationId` para a tela de Detalhes. Na edição, a tela de Detalhes envia o mesmo `calculationId` para a tela de Formulário, que carrega os dados existentes e atualiza o registro.

## Funcionalidade que eu queria implementar mas não deu tempo

Uma melhoria simples seria adicionar um campo para nome do restaurante. Eu começaria incluindo a propriedade `restaurantName` no tipo `TipCalculation`, depois adicionaria um novo campo no formulário, mostraria esse nome no card do histórico e também na tela de detalhes.

Outras ideias possíveis:

* filtro por data no histórico;
* opção de exportar histórico;
* opção de limpar todo o histórico.

## Uso de IA no projeto

* A IA foi utilizada como apoio para estruturar o projeto, sugerir organização de pastas, criar componentes iniciais, documentação e exemplos de lógica.
* As decisões finais, testes, ajustes visuais e entendimento do código foram revisados manualmente por mim.
* Trechos modificados manualmente após sugestão da IA devem ser marcados no código com o comentário: `// AJUSTADO MANUALMENTE`

## Trecho que eu escrevi sem ajuda de IA

TODO: colar aqui uma função ou trecho que eu realmente escrevi/ajustei manualmente e explicar o que ele faz.
