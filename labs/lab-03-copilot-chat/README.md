# Lab 03 — Copilot Chat

## 🎯 Objetivo

Usar o painel de chat do GitHub Copilot para fazer perguntas em linguagem natural, pedir explicações de código, obter refatorações e usar os comandos slash integrados.

---

## ✅ Pré-requisitos

- [ ] Lab 01 concluído (Copilot instalado e autenticado)
- [ ] Extensão **GitHub Copilot Chat** instalada no VS Code
- [ ] Um projeto ou arquivo aberto no VS Code

---

## 🛠️ Passo a passo

### Passo 1 — Abra o painel de chat

Existem duas formas de abrir o Copilot Chat:

- Clique no ícone de chat na **barra lateral esquerda** (ícone de balão)
- Use o atalho `Ctrl+Alt+I` (Windows/Linux) ou `Ctrl+Cmd+I` (macOS)

---

### Passo 2 — Faça sua primeira pergunta

No campo de texto do chat, digite uma pergunta em linguagem natural. Exemplos:

```
O que é uma função recursiva?
```

```
Qual a diferença entre GET e POST em APIs REST?
```

O Copilot responderá com explicações e, quando pertinente, exemplos de código.

---

### Passo 3 — Peça explicação de um trecho de código

1. Selecione um bloco de código no editor
2. Clique com o botão direito → **Copilot** → **Explain This**
3. Ou no chat, digite:

   ```
   /explain
   ```

   Com o código selecionado.

---

### Passo 4 — Use os comandos slash

O Copilot Chat tem comandos rápidos que ativam comportamentos específicos:

| Comando | O que faz |
|---------|-----------|
| `/explain` | Explica o código selecionado |
| `/fix` | Sugere correção para um problema no código |
| `/tests` | Gera testes para o código selecionado |
| `/doc` | Gera documentação (docstring/comentários) |
| `/clear` | Limpa o histórico do chat |

> 💡 Digite `/` no chat para ver a lista completa de comandos disponíveis.

---

### Passo 5 — Referencie arquivos e símbolos no chat

Você pode mencionar arquivos ou funções diretamente no chat:

- `#arquivo.js` — inclui o arquivo no contexto
- `@workspace` — pergunta sobre todo o projeto aberto

Exemplo:

```
@workspace Onde são feitas as chamadas de API neste projeto?
```

---

### Passo 6 — Aplique sugestões do chat diretamente no editor

Quando o Copilot sugerir código no chat:

1. Passe o mouse sobre o bloco de código
2. Clique em **Apply in Editor** (ou no ícone de inserir)
3. O código será inserido no cursor atual do editor

---

## 💡 Dicas gerais

- O Copilot Chat mantém contexto dentro da mesma conversa — faça perguntas de acompanhamento sem repetir o contexto
- Use `@workspace` para perguntas sobre o projeto inteiro
- Seja específico nas perguntas: "Como funciona este código?" é menos útil do que "Por que este loop pode gerar um índice fora do limite?"

---

## ✔️ Resultado esperado

Ao final deste lab você deve conseguir:
- Abrir e usar o painel do Copilot Chat
- Pedir explicações de código com `/explain`
- Usar comandos slash (`/fix`, `/tests`, `/doc`)
- Referenciar arquivos e símbolos no contexto do chat

---

## 🔗 Recursos

- [GitHub Copilot Chat — Documentação oficial](https://docs.github.com/copilot/github-copilot-chat/using-github-copilot-chat-in-your-ide)
- [Slash commands no Copilot Chat](https://docs.github.com/copilot/github-copilot-chat/copilot-chat-in-ides/using-github-copilot-chat-in-your-ide#slash-commands)
