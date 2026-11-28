# Catálogo - Prova A2 de Desenvolvimento Híbrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products , mostra o detalhe de cada produto com avaliações salvas no Firebase (Firestore) e permite favoritar. A equipe saiu e o app não roda mais.

## Aluno

Nome: Abner Gustavo Ribeiro Brito

Matrícula: 1250104835

## Como rodar

```
npm install
npx expo start
```

Depois abra no navegador (tecla w), no emulador Android (tecla a) ou no Expo Go pelo QR Code.

Observação: o arquivo `src/services/firebaseConfig.js` não está no repositório (está no `.gitignore`). Ele foi anexado no Teams e deve ser copiado para `src/services/`.

## Questão 1 - Defeitos que impedem o funcionamento do aplicativo

| Arquivo | O que estava errado | Como corrigido |
|---|---|---|
| App.js | Importava `./src/screens/ProdutoScreen`, arquivo que não existe (o arquivo é `DetalheScreen.js`) | Import trocado para `DetalheScreen` |
| App.js | Faltava o `FavoritosProvider`; `useFavoritos()` retornava null e a lista quebrava | App envolvido com `<FavoritosProvider>` |
| src/screens/ListaScreen.js | Navegava com `{ id }`, mas o detalhe lê `route.params.produtoId` | Passa `{ produtoId: item.id }` |

## Questão 2 - Avaliações no Firebase

ID do meu projeto Firebase: sala-de-espera-c3802

## Questão 3 - Credenciais fora do GitHub

As credenciais do meu Firebase ficam em `src/services/firebaseConfig.js`, listado no `.gitignore`, e são importadas por `src/services/firebase.js`. O arquivo nunca foi commitado e foi anexado no Teams.

## Questão 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigido |
|---|---|---|---|
| src/services/sessao.js | Token salvo em texto puro no AsyncStorage (localStorage na web), contendo e-mail e timestamp | Qualquer script malicioso (XSS) lê o token; o e-mail vaza e o token é previsível e forjável | Token aleatório sem e-mail, guardado no `expo-secure-store` (na web só em memória); token antigo removido |
| src/screens/DetalheScreen.js | `setInterval` sem `clearInterval` | Cada abertura deixa um timer vivo: requisições repetidas a cada 30 s, vazamento de memória, gasto de dados e bateria | `useEffect` com cleanup que limpa o intervalo |

## Questão 5 - Carregando e erro na lista

`ListaScreen` mostra "Carregando..." durante a busca e uma mensagem de erro com botão "Tentar de novo" quando não há internet ou a API falha.
