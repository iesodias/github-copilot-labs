# Lab 01 — Setup: Instalando e configurando o GitHub Copilot

## 🎯 Objetivo

Instalar a extensão do GitHub Copilot no Visual Studio Code, autenticar com sua conta GitHub e verificar que tudo está funcionando corretamente.

---

## ✅ Pré-requisitos

- [ ] Conta no [GitHub](https://github.com) com acesso ao GitHub Copilot (trial, individual ou business)
- [ ] [Visual Studio Code](https://code.visualstudio.com/) instalado (versão 1.85 ou superior)
- [ ] Acesso à internet

---

## 🛠️ Passo a passo

### Passo 1 — Verifique seu acesso ao Copilot

Acesse [github.com/settings/copilot](https://github.com/settings/copilot) e confirme que o Copilot está habilitado na sua conta.

> 💡 **Não tem acesso ainda?** Ative o trial gratuito de 30 dias em [github.com/features/copilot](https://github.com/features/copilot).

---

### Passo 2 — Instale a extensão GitHub Copilot no VS Code

1. Abra o **VS Code**
2. Acesse a aba de Extensões (`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. Pesquise por **GitHub Copilot**
4. Clique em **Install** na extensão oficial da GitHub

> Instale também a extensão **GitHub Copilot Chat** para habilitar o painel de chat (será usado nos próximos labs).

---

### Passo 3 — Autentique com sua conta GitHub

1. Após instalar, clique no ícone do Copilot na barra de status (canto inferior direito)
2. Clique em **Sign in to GitHub**
3. Uma janela do navegador será aberta — autorize o VS Code a acessar sua conta
4. Volte ao VS Code — o ícone do Copilot deve aparecer ativo (sem o ❌)

---

### Passo 4 — Teste a instalação

1. Crie um novo arquivo (qualquer extensão: `.py`, `.js`, `.ts`, `.go` etc.)
2. Digite um comentário descritivo, por exemplo:

   ```python
   # função que calcula o fatorial de um número
   ```

3. Pressione `Enter` e aguarde — o Copilot deve sugerir código em cinza
4. Pressione `Tab` para aceitar a sugestão

> Se a sugestão aparecer, parabéns! O Copilot está funcionando. ✅

---

## 💡 Dicas gerais

- O ícone do Copilot na barra inferior do VS Code indica o status: ativo, carregando ou com erro
- Se não aparecerem sugestões, verifique: extensão instalada, autenticado, e arquivo salvo com uma extensão reconhecida
- Você pode pausar/retomar o Copilot clicando no ícone e selecionando "Disable/Enable"

---

## ✔️ Resultado esperado

Ao final deste lab você deve:
- Ter a extensão GitHub Copilot instalada e autenticada no VS Code
- Ver sugestões automáticas de código ao digitar em qualquer arquivo

---

## 🔗 Recursos

- [Documentação oficial — Getting started with Copilot](https://docs.github.com/copilot/getting-started-with-github-copilot)
- [Extensão no VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot)
- [Trilha Microsoft Learn — Introdução ao GitHub Copilot](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/)
