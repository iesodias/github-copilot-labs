# Lab 02 — Bate-papo com o Copilot no VS Code

## Objetivo

Aprender a usar o painel de chat do GitHub Copilot no VS Code para fazer perguntas sobre código, explorar modos de conversa (Ask, Plan e Agent) e usar os recursos de contexto como variáveis, participantes e comandos slash.

---

## Pre-requisitos

- [ ] Lab 01 concluído (VS Code instalado com as extensões GitHub Copilot e GitHub Copilot Chat ativas)
- [ ] Conta GitHub autenticada no VS Code
- [ ] Uma pasta aberta no VS Code (pode ser qualquer pasta, mesmo vazia)

---

## Passo a passo

### Passo 1 — Abra o painel de chat

Existem duas formas de abrir o Copilot Chat:

- Clique no icone de chat na barra de titulo do VS Code (canto superior direito)
- Use o atalho `Ctrl+Alt+I` no Windows/Linux ou `Ctrl+Cmd+I` no macOS

O painel de chat abrirá na lateral do editor. Você verá um campo de texto na parte inferior onde pode digitar suas perguntas.

> **Dica:** Se o icone de chat não aparecer na barra de titulo, clique com o botão direito nela e certifique-se de que a opção **Command Center** está marcada.

---

### Passo 2 — Conheça os modos de conversa

O Copilot Chat opera em três modos, selecionáveis pelo menu suspenso na parte inferior do painel:

**Ask**

Modo para perguntas e respostas. Use quando quiser entender como algo funciona, explorar conceitos ou obter sugestões de código pontuais. O Copilot responde sem modificar arquivos automaticamente.

**Plan**

Modo para planejamento. O Copilot analisa a tarefa descrita, pesquisa o código existente e monta um plano de implementação detalhado antes de fazer qualquer alteração. Você revisa e aprova o plano antes de continuar.

**Agent**

Modo autônomo. O Copilot determina os arquivos a modificar, executa os passos necessários (incluindo comandos no terminal) e itera até concluir a tarefa. Use para tarefas complexas com múltiplos passos.

Para alternar entre os modos, clique no menu suspenso de agentes na parte inferior do painel de chat.

---

### Passo 3 — Faça sua primeira pergunta no modo Ask

1. Selecione **Ask** no menu de modos
2. Digite uma pergunta em linguagem natural, por exemplo:

   ```
   O que é uma API REST e como ela funciona?
   ```

3. Pressione `Enter`

O Copilot responderá com texto explicativo e, quando pertinente, exemplos de código. Você pode continuar a conversa com perguntas de acompanhamento sem repetir o contexto.

---

### Passo 4 — Use participantes de chat com @

Participantes são especialistas com domínio em áreas específicas. Para usá-los, digite `@` no campo de chat:

| Participante | Quando usar |
|---|---|
| `@workspace` | Perguntas sobre o projeto inteiro aberto no VS Code |
| `@vscode` | Perguntas sobre configurações, atalhos e recursos do VS Code |
| `@github` | Perguntas com acesso a habilidades do GitHub (issues, PRs, busca na web) |

Exemplo:

```
@vscode como faço para mudar o tema de cores do editor?
```

```
@workspace quais arquivos deste projeto lidam com autenticação?
```

> **Dica:** O Copilot pode inferir o participante correto automaticamente com base na sua pergunta. Você não precisa sempre especificar — mas usar `@` garante precisão.

---

### Passo 5 — Use comandos slash para ações rápidas

Comandos slash ativam comportamentos específicos sem precisar escrever prompts longos. Digite `/` no campo de chat para ver a lista completa.

Os principais comandos:

| Comando | O que faz |
|---|---|
| `/explain` | Explica o código selecionado no editor |
| `/fix` | Sugere correção para um problema no código selecionado |
| `/tests` | Gera testes para o código selecionado |
| `/doc` | Gera documentação (docstring, comentários) para o código selecionado |
| `/new` | Cria um novo arquivo ou projeto a partir de uma descrição |

Como usar:

1. Selecione um trecho de código no editor
2. Abra o chat e digite:
   ```
   /explain
   ```
3. Pressione `Enter` — o Copilot explicará o código selecionado

---

### Passo 6 — Use variaveis de contexto com #

Variaveis de contexto permitem incluir referências específicas na sua pergunta. Digite `#` no campo de chat para ver as opções disponíveis.

| Variavel | O que inclui |
|---|---|
| `#file` | Um arquivo específico do projeto |
| `#selection` | O trecho de código selecionado no editor |
| `#codebase` | O contexto do projeto inteiro |
| `#web` | Habilita busca na web (requer `@github`) |

Exemplos de uso:

```
explique o que faz o #file:README.md
```

```
como posso melhorar a função que está em #selection?
```

```
@github #web qual é a versão LTS atual do Node.js?
```

---

### Passo 7 — Aplique código sugerido no editor

Quando o Copilot sugerir um bloco de código na resposta:

1. Passe o mouse sobre o bloco de código
2. Clique no botão **Apply in Editor** (ou no icone de inserir codigo)
3. O código será inserido na posição atual do cursor no editor

Você também pode copiar o bloco manualmente clicando no icone de copia no canto superior direito do bloco.

---

### Passo 8 — Experimente o modo Plan

1. Selecione **Plan** no menu de modos
2. Descreva uma tarefa, por exemplo:

   ```
   Crie uma pagina HTML simples com um formulario de contato com campos de nome, email e mensagem
   ```

3. O Copilot analisará a tarefa e apresentará um plano detalhado antes de fazer qualquer alteração
4. Revise o plano. Você pode:
   - Clicar em **Start Implementation** para executar o plano no modo Agent
   - Clicar em **Open in Editor** para abrir o plano como arquivo Markdown

---

## Dicas

- Seja específico nas perguntas: "por que esse loop pode causar erro de índice?" é mais útil do que "o que há de errado com esse código?"
- O chat mantém contexto dentro da mesma conversa — faça perguntas de acompanhamento sem repetir tudo
- Use `Ctrl+L` / `Cmd+L` para limpar o histórico do chat e iniciar uma nova conversa
- Para ver quais arquivos o Copilot usou para gerar uma resposta, clique em **Used N references** no topo da resposta
- Cada prompt enviado no modo Agent conta como uma requisição premium; as ações automaticas do agente nao sao cobradas separadamente

---

## Resultado esperado

Ao final deste lab você deve conseguir:

- Abrir o painel de chat do Copilot no VS Code
- Alternar entre os modos Ask, Plan e Agent
- Fazer perguntas usando participantes (`@workspace`, `@vscode`, `@github`)
- Usar comandos slash (`/explain`, `/fix`, `/tests`, `/doc`)
- Referenciar arquivos e trechos de código com variáveis de contexto (`#file`, `#selection`)
- Aplicar código sugerido pelo chat diretamente no editor

---

## Recursos

- [Bate-papo do Copilot no IDE — Documentacao oficial (pt-BR)](https://docs.github.com/pt/copilot/how-tos/chat-with-copilot/chat-in-ide)
- [Introducao a prompts para Copilot Chat](https://docs.github.com/en/copilot/get-started/getting-started-with-prompts-for-copilot-chat)
- [GitHub Copilot Chat cheat sheet](https://docs.github.com/en/copilot/using-github-copilot/github-copilot-chat-cheat-sheet?tool=vscode)
- [Copilot Chat no VS Code — Documentacao do VS Code](https://code.visualstudio.com/docs/copilot/copilot-chat)
