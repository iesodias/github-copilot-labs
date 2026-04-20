# Lab 06 — Copilot CLI: GitHub Copilot na linha de comando

## 🎯 Objetivo

Usar o **GitHub Copilot no terminal** com a GitHub CLI para obter sugestões de comandos e explicações diretamente na linha de comando, sem precisar abrir o editor.

---

## ✅ Pré-requisitos

- [ ] Lab 01 concluído (Copilot ativo na sua conta GitHub)
- [ ] [GitHub CLI (`gh`)](https://cli.github.com/) instalado
- [ ] Autenticado na GitHub CLI (`gh auth login`)
- [ ] Extensão Copilot CLI instalada (veja Passo 1)

---

## 🛠️ Passo a passo

### Passo 1 — Instale a extensão Copilot na GitHub CLI

```bash
gh extension install github/gh-copilot
```

Verifique a instalação:

```bash
gh copilot --help
```

> 💡 Se o `gh` não estiver instalado, veja: [cli.github.com](https://cli.github.com/)

---

### Passo 2 — `gh copilot suggest`: peça sugestões de comandos

Use este subcomando quando você **sabe o que quer fazer**, mas não sabe o comando exato:

```bash
gh copilot suggest "listar todos os arquivos modificados no último commit"
```

```bash
gh copilot suggest "compactar uma pasta em tar.gz excluindo a pasta node_modules"
```

```bash
gh copilot suggest "ver o uso de disco por diretório ordenado do maior para o menor"
```

O Copilot perguntará o tipo de comando (shell, git ou gh) e sugerirá o comando adequado. Você pode executá-lo diretamente ou copiar para o terminal.

---

### Passo 3 — `gh copilot explain`: entenda comandos desconhecidos

Use este subcomando quando você **encontra um comando** e quer entender o que ele faz:

```bash
gh copilot explain "git rebase -i HEAD~3"
```

```bash
gh copilot explain "awk '{print $1}' arquivo.txt"
```

```bash
gh copilot explain "curl -X POST -H 'Content-Type: application/json' -d '{\"key\":\"value\"}' https://api.exemplo.com"
```

O Copilot retornará uma explicação detalhada de cada parte do comando.

---

### Passo 4 — Modo interativo

Você pode abrir o Copilot CLI em modo interativo digitando apenas:

```bash
gh copilot suggest
```

ou

```bash
gh copilot explain
```

Sem argumentos, o Copilot pedirá sua entrada de forma interativa.

---

### Passo 5 — Pratique com cenários reais

Experimente os seguintes desafios usando `gh copilot suggest`:

1. "criar um alias permanente no bash para o comando `git status`"
2. "encontrar todos os arquivos `.log` com mais de 7 dias e deletá-los"
3. "mostrar as 10 portas mais abertas no sistema"
4. "fazer um curl que envia um JSON com os campos nome e email"

---

## 💡 Dicas gerais

- Use `suggest` quando quiser **fazer algo** mas não sabe o comando
- Use `explain` quando quiser **entender** um comando existente
- Combine com pipes e scripts shell para automatizar tarefas complexas
- O Copilot CLI entende contexto em português — não precisa escrever em inglês

---

## ✔️ Resultado esperado

Ao final deste lab você deve conseguir:
- Instalar e configurar a extensão Copilot na GitHub CLI
- Usar `gh copilot suggest` para obter sugestões de comandos em linguagem natural
- Usar `gh copilot explain` para entender comandos desconhecidos
- Incorporar o Copilot CLI no seu fluxo diário de terminal

---

## 🔗 Recursos

- [GitHub Copilot in the CLI — Documentação oficial](https://docs.github.com/copilot/github-copilot-in-the-cli/using-github-copilot-in-the-cli)
- [GitHub CLI — Instalação](https://cli.github.com/)
- [Trilha Microsoft Learn — Copilot CLI](https://learn.microsoft.com/training/modules/introduction-to-github-copilot/)
