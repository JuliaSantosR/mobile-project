# Agenda de Estudos

Aplicativo mobile desenvolvido com **React Native** e **Expo** para organizar tarefas de estudo. Prática guiada da disciplina de Desenvolvimento Mobile.

## Funcionalidades

- Navegação por **3 abas**: Início, Cadastro e Lista
- **Formulário** de cadastro com validação de campos
- **Lista** de tarefas com `FlatList`
- Estado compartilhado entre telas via **React Context**
- Tela de **Detalhes** da tarefa selecionada

### Desafios extras implementados

| # | Desafio | Descrição |
|---|---------|-----------|
| 1 | Prioridade | Campo Baixa / Média / Alta no cadastro e na lista |
| 2 | Mínimo de caracteres | Descrição com no mínimo 10 caracteres |
| 3 | Tela Detalhes | Exibe todas as informações da tarefa |
| 4 | Excluir tarefa | Confirmação com `Alert` antes de excluir |
| 5 | Visual personalizado | Paleta índigo/roxo e cards com elevação |
| 6 | Contador na Home | Total, pendentes e concluídas |
| 7 | Status da tarefa | Marcar como concluída ou pendente |
| 8 | Validação de data | Formato `dd/mm/aaaa` com máscara automática |

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- [Expo Go](https://expo.dev/go) no celular **ou** emulador Android configurado

## Instalação

```bash
# Clone ou copie o projeto e entre na pasta
cd agenda-estudos

# Instale as dependências (se ainda não instalou)
npm install
```

Se estiver criando o projeto do zero:

```bash
npx create-expo-app@latest agenda-estudos --template blank
cd agenda-estudos

npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
```

## Como executar

```bash
npx expo start
```

- Escaneie o **QR Code** com o app **Expo Go** (Android/iOS)
- Pressione **`a`** para abrir no emulador Android
- Pressione **`w`** para abrir no navegador (web)

Outros comandos:

```bash
npm run android   # Expo + Android
npm run ios       # Expo + iOS (requer macOS para build nativo)
npm run web       # Expo + Web
```

## Estrutura do projeto

```text
agenda-estudos/
├── App.js                          # Navegação principal (tabs + stack)
├── index.js
├── package.json
└── src/
    ├── context/
    │   └── TarefasContext.js       # Estado global das tarefas
    └── screens/
        ├── HomeScreen.js           # Aba Início + contadores
        ├── CadastroScreen.js       # Aba Cadastro + formulário
        ├── ListaScreen.js          # Aba Lista + FlatList
        └── DetalhesScreen.js       # Detalhes da tarefa
```

## Dependências principais

| Pacote | Uso |
|--------|-----|
| `expo` | Framework e ferramentas de desenvolvimento |
| `react` / `react-native` | Interface do aplicativo |
| `@react-navigation/native` | Navegação entre telas |
| `@react-navigation/bottom-tabs` | Barra inferior com abas |
| `@react-navigation/native-stack` | Pilha Lista → Detalhes |
| `react-native-screens` | Otimização de telas nativas |
| `react-native-safe-area-context` | Área segura (notch, status bar) |

## Como usar o app

1. Abra a aba **Cadastro** e preencha: disciplina, descrição, data e prioridade.
2. Toque em **Salvar Tarefa** — os campos são limpos após o sucesso.
3. Veja as tarefas na aba **Lista**.
4. Toque em uma tarefa para abrir **Detalhes**.
5. Use **Concluir** / **Desfazer** ou **Excluir** na lista ou nos detalhes.
6. Na aba **Início**, confira os contadores de tarefas.

## Checklist de testes

- [ ] App inicia sem erros (`npx expo start`)
- [ ] Navegação entre as 3 abas funciona
- [ ] Cadastro de pelo menos 3 tarefas
- [ ] Campos limpos após salvar
- [ ] Lista exibe os dados cadastrados
- [ ] Validação com campo vazio exibe mensagem de erro
- [ ] Descrição com menos de 10 caracteres é rejeitada
- [ ] Data fora do formato `dd/mm/aaaa` é rejeitada
- [ ] Tela Detalhes abre ao tocar na tarefa
- [ ] Exclusão pede confirmação
- [ ] Contadores na Home atualizam corretamente

## Perguntas de fixação

1. **Qual a função do `NavigationContainer`?**  
   Envolve o app e gerencia o estado da navegação (rota atual, histórico, etc.).

2. **Diferença entre abas e pilha?**  
   **Abas** alternam telas principais fixas na barra inferior. **Pilha** empilha telas (ex.: Lista → Detalhes) com botão voltar.

3. **Por que `useState` no formulário?**  
   Para controlar o valor dos inputs e reagir a mudanças (validação, limpar campos, habilitar botões).

4. **Por que `FlatList` para listas?**  
   Renderiza apenas os itens visíveis na tela, melhorando desempenho em listas grandes.

5. **O que acontece com os dados ao fechar o app?**  
   Os dados são perdidos porque ficam apenas na memória RAM (`useState` / Context), sem persistência em disco.

6. **Como salvar dados permanentemente?**  
   Usar `AsyncStorage`, SQLite (`expo-sqlite`), ou um backend (Firebase, API REST).

## Entrega da atividade

- Enviar este projeto ou link do repositório
- Prints das três abas funcionando
- Listar quais desafios extras foram implementados (todos os 8 estão no projeto)
- Breve comentário sobre dificuldades encontradas

## Autor

Disciplina: Desenvolvimento Mobile  
Professor: Marcelo da Silva
