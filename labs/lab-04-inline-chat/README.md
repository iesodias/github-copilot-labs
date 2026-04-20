# Lab 04 — Inline Chat: Refatorando e gerando código no editor

## 🎯 Objetivo

Usar o **Inline Chat** do GitHub Copilot para refatorar código, corrigir bugs e gerar novos trechos diretamente na posição do cursor, sem sair do editor.

---

## ✅ Pré-requisitos

- [ ] Lab 01 concluído (Copilot instalado e autenticado)
- [ ] Extensão GitHub Copilot Chat instalada
- [ ] Um arquivo com código aberto no VS Code

---

## 🛠️ Passo a passo

### Passo 1 — Abra o Inline Chat

Posicione o cursor na linha onde quer gerar ou modificar código e pressione:

| Sistema | Atalho |
|---------|--------|
| Windows/Linux | `Ctrl + I` |
| macOS | `Cmd + I` |

Uma pequena caixa de texto aparecerá diretamente no editor.

---

### Passo 2 — Gere código a partir de uma instrução

Com o Inline Chat aberto, descreva o que você quer:

```
crie uma função que valida se um email é válido
```

Pressione `Enter`. O Copilot inserirá o código sugerido logo abaixo.

> Você pode **aceitar** (`Accept`) ou **descartar** (`Discard`) a sugestão usando os botões que aparecem.

---

### Passo 3 — Refatore código existente

1. **Selecione** o trecho de código que quer modificar
2. Pressione `Cmd+I` / `Ctrl+I`
3. Digite a instrução de refatoração, por exemplo:

   ```
   extraia essa lógica para uma função separada
   ```

   ou

   ```
   renomeie as variáveis para nomes mais descritivos
   ```

4. O Copilot mostrará o diff da mudança proposta — aceite ou descarte

---

### Passo 4 — Corrija um bug com Inline Chat

1. Selecione o código com problema
2. Abra o Inline Chat (`Cmd+I` / `Ctrl+I`)
3. Digite:

   ```
   /fix
   ```

   O Copilot analisará e sugerirá a correção.

---

### Passo 5 — Adicione documentação ao código

1. Selecione uma função ou classe
2. Abra o Inline Chat
3. Digite:

   ```
   /doc
   ```

   O Copilot gerará comentários de documentação (docstring, JSDoc etc.) para o código selecionado.

---

## 💡 Dicas gerais

- O Inline Chat é mais eficiente quando você **seleciona exatamente** o trecho que quer modificar antes de abrir
- Use linguagem natural e seja direto: "simplifique este loop" é melhor do que "faça esse código melhor"
- O diff colorido facilita ver o que será adicionado (verde) e removido (vermelho) antes de aceitar

---

## ✔️ Resultado esperado

Ao final deste lab você deve conseguir:
- Abrir o Inline Chat com o atalho de teclado
- Gerar código novo diretamente no cursor
- Refatorar trechos de código com uma instrução em linguagem natural
- Usar `/fix` e `/doc` no Inline Chat

---

## 🔗 Recursos

- [Inline Chat no VS Code — Documentação](https://docs.github.com/copilot/github-copilot-chat/copilot-chat-in-ides/using-github-copilot-chat-in-your-ide#asking-questions-in-the-inline-chat)
- [Refactoring com Copilot](https://docs.github.com/copilot/using-github-copilot/getting-code-suggestions-in-your-ide-with-github-copilot)
