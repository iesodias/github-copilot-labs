# Lab 02 — Primeiras Sugestões com GitHub Copilot

## 🎯 Objetivo

Aprender a interagir com as sugestões do GitHub Copilot: como aceitar, recusar, navegar entre sugestões alternativas e usar comentários como guias para geração de código.

---

## ✅ Pré-requisitos

- [ ] Lab 01 concluído (Copilot instalado e autenticado no VS Code)
- [ ] Um arquivo aberto no VS Code (qualquer linguagem)

---

## 🛠️ Passo a passo

### Passo 1 — Entenda como o Copilot sugere código

O Copilot analisa o contexto do arquivo (nome, imports, comentários e código já escrito) e sugere completações em **texto cinza** enquanto você digita.

Abra o arquivo `starter/exemplo.js` (ou crie um novo arquivo com qualquer extensão) e acompanhe os próximos passos.

---

### Passo 2 — Aceitar uma sugestão

1. Digite um comentário descrevendo o que você quer, por exemplo:

   ```js
   // função que verifica se um número é par
   ```

2. Pressione `Enter`
3. Aguarde a sugestão aparecer em cinza
4. Pressione **`Tab`** para aceitar

---

### Passo 3 — Recusar uma sugestão

Se a sugestão não for o que você quer:

- Pressione **`Esc`** para recusar e continuar digitando manualmente
- Ou simplesmente continue digitando — o Copilot irá adaptar a sugestão

---

### Passo 4 — Ver sugestões alternativas

O Copilot pode ter mais de uma sugestão para o mesmo contexto.

| Ação | Windows/Linux | macOS |
|------|--------------|-------|
| Próxima sugestão | `Alt + ]` | `Option + ]` |
| Sugestão anterior | `Alt + [` | `Option + [` |
| Abrir painel de sugestões | `Ctrl + Enter` | `Ctrl + Enter` |

> 💡 O painel de sugestões (`Ctrl + Enter`) mostra até 10 opções lado a lado — útil quando você quer comparar alternativas.

---

### Passo 5 — Use comentários como instruções

Comentários detalhados geram melhores sugestões. Experimente:

```
// função que recebe uma lista de produtos com nome e preço
// e retorna os 3 mais baratos ordenados do menor para o maior preço
```

Pressione `Enter` e veja o que o Copilot sugere.

---

### Passo 6 — Aceitar parcialmente uma sugestão

Você não precisa aceitar a sugestão completa:

| Ação | Windows/Linux | macOS |
|------|--------------|-------|
| Aceitar próxima palavra | `Ctrl + →` | `Cmd + →` |

---

## 💡 Dicas gerais

- Quanto mais contexto você der (nomes de variáveis descritivos, comentários, imports), melhores serão as sugestões
- O Copilot aprende com o arquivo inteiro — mantenha o código já escrito coerente
- Não aceite sugestões às cegas: sempre revise o código gerado

---

## ✔️ Resultado esperado

Ao final deste lab você deve conseguir:
- Fazer o Copilot gerar código a partir de um comentário
- Aceitar, recusar e navegar entre sugestões
- Aceitar sugestões parcialmente (palavra a palavra)

---

## 🔗 Recursos

- [Copilot Keyboard Shortcuts — VS Code](https://docs.github.com/copilot/getting-started-with-github-copilot?tool=vscode#keyboard-shortcuts-1)
- [Melhores práticas de prompt para Copilot](https://docs.github.com/copilot/using-github-copilot/prompt-engineering-for-github-copilot)
