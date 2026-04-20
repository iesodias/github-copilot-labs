# Lab 05 — Gerando Testes Unitários com GitHub Copilot

## 🎯 Objetivo

Usar o GitHub Copilot para gerar testes unitários automaticamente a partir de código existente, economizando tempo e aumentando a cobertura de testes.

---

## ✅ Pré-requisitos

- [ ] Labs 01, 02 e 03 concluídos
- [ ] Um arquivo com funções ou classes que possam ser testadas
- [ ] (Opcional) Framework de testes instalado para sua linguagem

---

## 🛠️ Passo a passo

### Passo 1 — Prepare o código a ser testado

Use o arquivo em `starter/` ou crie um arquivo com uma ou mais funções simples. Exemplo genérico:

```
// Qualquer função com lógica verificável:
// - cálculos matemáticos
// - validações de string
// - transformações de dados
```

---

### Passo 2 — Gere testes com o comando `/tests` no Chat

1. **Selecione** a função que você quer testar no editor
2. Abra o **Copilot Chat** (`Ctrl+Alt+I` / `Ctrl+Cmd+I`)
3. Digite:

   ```
   /tests
   ```

4. O Copilot gerará um conjunto de testes cobrindo casos comuns e casos extremos (edge cases)

---

### Passo 3 — Gere testes via Inline Chat

Você também pode usar o Inline Chat (`Cmd+I` / `Ctrl+I`) diretamente:

1. Posicione o cursor abaixo da função
2. Abra o Inline Chat
3. Digite:

   ```
   gere testes unitários para a função acima
   ```

---

### Passo 4 — Peça casos de teste específicos

Para cobrir cenários específicos, seja explícito no chat:

```
gere um teste para o caso onde a entrada é nula
```

```
adicione um teste que verifica o comportamento com uma lista vazia
```

```
gere testes para os casos extremos: valor mínimo e máximo possíveis
```

---

### Passo 5 — Revise e ajuste os testes gerados

O Copilot gera testes como ponto de partida. Sempre:

- Verifique se os valores esperados (`expected`) estão corretos
- Remova testes redundantes
- Adicione casos de teste que o Copilot não cobriu
- Garanta que os testes sejam independentes entre si

> 💡 **Dica:** Um bom teste deve falhar quando o código está errado e passar quando está correto. Use o Copilot para gerar, mas use seu julgamento para validar.

---

## 💡 Dicas gerais

- Funções puras (sem efeitos colaterais) são as mais fáceis de testar — o Copilot gera testes melhores para elas
- Dê nomes descritivos às funções e parâmetros — o Copilot usa esses nomes para gerar testes mais legíveis
- Peça explicitamente: "gere testes que cubram pelo menos 5 casos diferentes"

---

## ✔️ Resultado esperado

Ao final deste lab você deve conseguir:
- Usar `/tests` no Copilot Chat para gerar testes a partir de código selecionado
- Usar o Inline Chat para gerar testes na posição do cursor
- Pedir ao Copilot casos de teste específicos (edge cases, valores nulos, listas vazias)
- Revisar criticamente os testes gerados antes de usá-los

---

## 🔗 Recursos

- [Gerando testes com Copilot — Documentação](https://docs.github.com/copilot/using-github-copilot/getting-code-suggestions-in-your-ide-with-github-copilot)
- [Boas práticas de testes unitários](https://learn.microsoft.com/training/modules/visual-studio-test-tools/)
