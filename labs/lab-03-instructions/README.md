# Lab 03 — Instruindo o Copilot com Custom Instructions

## Objetivo

Aprender a criar e configurar instruções personalizadas para o GitHub Copilot, fazendo com que ele siga as convenções do seu projeto automaticamente em todas as interações, sem precisar repetir contexto a cada prompt.

.github/instructions/python.instructions.md

---

## Pre-requisitos

- [ ] Lab 02 concluído (Copilot Chat ativo e funcionando no VS Code)
- [ ] Conta GitHub autenticada no VS Code
- [ ] Uma pasta aberta no VS Code (pode ser qualquer pasta)

---

## Passo a passo

### Passo 1 — Entenda o que são custom instructions

As **custom instructions** são arquivos de texto que ensinam o Copilot a seguir as regras do seu projeto. Em vez de repetir "responda em português" ou "use async/await" em cada prompt, você escreve uma vez e o Copilot aplica automaticamente em todas as respostas.

Existem dois tipos principais:

| Tipo | Arquivo | Escopo |
|---|---|---|
| Instrucoes de repositorio | `.github/copilot-instructions.md` | Aplica para todos que abrirem o projeto |
| Instrucoes de usuario | Configuracoes do VS Code | Aplica apenas para voce, em qualquer projeto |

Neste lab voce vai criar os dois tipos.

---

### Passo 2 — Crie o arquivo de instrucoes do repositorio

1. Na raiz do seu projeto, crie a pasta `.github` (se ainda nao existir):

   #### Windows
   ```
   mkdir .github
   ```

   #### macOS / Linux
   ```
   mkdir -p .github
   ```

2. Dentro da pasta `.github`, crie o arquivo `copilot-instructions.md`

3. Estruture o arquivo com YAML frontmatter obrigatorio e instrucoes organizadas:

```markdown
---
description: 'Convencoes de codificacao e padroes de projeto'
applyTo: '**'
---

## Linguagem

- Sempre responda em portugues (pt-BR)

## Codigo

- Use async/await em vez de .then()/.catch()
- Sempre inclua tratamento de erros em operacoes assincronas

## Nomenclatura

- Use camelCase para variaveis, funcoes e metodos
- Use UPPER_SNAKE_CASE para constantes
- Prefixe membros privados com underscore (_)
```

> **Dica:** O YAML frontmatter no inicio do arquivo (entre `---`) define o escopo e descricao. O Copilot le este arquivo automaticamente sem necessidade de configuracao adicional no VS Code.

> **Dica:** Use o campo `applyTo` para aplicar instrucoes seletivas: `'**/*.ts'` para TypeScript, `'src/**'` para pasta especifica, ou `'**'` para todos os arquivos.

---

### Passo 3 — Verifique se o arquivo esta sendo reconhecido

1. Abra o Copilot Chat (`Ctrl+Alt+I` / `Ctrl+Cmd+I`)
2. Digite o seguinte prompt:

   ```
   Quais instrucoes voce esta seguindo para este projeto?
   ```

3. O Copilot deve listar as regras definidas no seu `copilot-instructions.md`

> **Dica:** Se o Copilot nao mencionar suas instrucoes, verifique se o arquivo esta exatamente em `.github/copilot-instructions.md` a partir da raiz do projeto.

---

### Passo 4 — Crie instrucoes de usuario no VS Code

As instrucoes de usuario complementam as de repositorio e se aplicam a qualquer projeto que voce abrir.

1. Abra as configuracoes do VS Code: `Ctrl+,` / `Cmd+,`
2. Pesquise por `copilot instructions`
3. Clique em **Edit in settings.json** na opcao `Github › Copilot › Chat: Code Generation Instructions`
4. Adicione suas instrucoes pessoais no formato abaixo:

```json
"github.copilot.chat.codeGeneration.instructions": [
  {
    "text": "Sempre responda em portugues (pt-BR). Use nomes de variaveis em ingles."
  }
]
```

> **Dica:** Voce tambem pode apontar para um arquivo externo em vez de escrever inline, usando a chave `"file"` no lugar de `"text"`:
> ```json
> { "file": ".github/minhas-instrucoes.md" }
> ```

---

### Passo 5 — Teste as instrucoes na pratica

Com o arquivo `.github/copilot-instructions.md` salvo, abra o Copilot Chat e envie um prompt que normalmente exigiria contexto extra:

```
Crie uma funcao que busca dados de uma API e retorna o resultado
```

Observe que o Copilot deve:
- Responder em portugues (se voce incluiu essa instrucao)
- Usar `async/await` automaticamente (se voce incluiu essa convencao)
- Seguir as demais regras definidas no arquivo

#### Resultado esperado com instrucoes

```javascript
// Bom: Segue async/await e trata erros
async function fetchApiData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erro ao buscar dados da API:', error);
    throw error;
  }
}
```

#### Resultado sem instrucoes

```javascript
// Sem instrucoes: Pode usar .then()/.catch()
function fetchApiData(url) {
  return fetch(url)
    .then(response => response.json());
}
```

Compare o resultado com o que voce obteria sem as instrucoes para ver a diferenca concreta.

---

### Passo 6 — Explore o arquivo de exemplo

O arquivo `starter/.github/copilot-instructions.md` deste lab contem um exemplo completo com secoes para:

- Linguagem e tom de resposta
- Padroes de codigo (JavaScript/TypeScript)
- Estrutura de pastas do projeto
- Convencoes de testes
- O que o Copilot deve evitar fazer

Use-o como base e adapte para o seu projeto real, removendo o que nao se aplica e adicionando as convencoes especificas da sua equipe.

---

### Passo 7 — Estruture instrucoes avancadas (opcional)

Para projetos maiores, considere criar multiplos arquivos de instrucoes com escopo seletivo:

```markdown
# .github/typescript.instructions.md
---
description: 'Convencoes TypeScript do projeto'
applyTo: '**/*.ts, **/*.tsx'
---

## Type Safety
- Sempre use tipos explícitos em funcoes publicas
- Evite `any` — use `unknown` quando necessario

# .github/tests.instructions.md
---
description: 'Convencoes para testes'
applyTo: '**/*.test.ts, **/*.spec.ts'
---

## Testes
- Nomeie testes descritivamente com `should` ou `should not`
- Use antes e depois para configuracao e limpeza
```

Isso permite que o Copilot aplique regras diferentes baseado no tipo de arquivo, mantendo as instrucoes organizadas e faceis de manter.

---

## Dicas

- **Seja especifico:** "use camelCase em variaveis JavaScript" funciona melhor do que "siga as boas praticas"
- **Organize em secoes:** Use cabecalhos Markdown (`##`) para facilitar leitura e manutencao
- **Foque no nao obvio:** Inclua regras que linters padrao nao cobrem (ex: padroes de tratamento de erro especificos do projeto)
- **Inclua o raciocinio:** Explicar *por que* uma regra existe ajuda o Copilot a fazer melhor em casos extremos
- **Use exemplos:** Mostre Good Example vs Bad Example para deixar clara a intencao
- **Prioridade:** Instrucoes de repositorio (.github/copilot-instructions.md) tem prioridade sobre instrucoes de usuario
- **Mantenha enxuto:** Instrucoes muito longas ou contraditórias podem ser ignoradas parcialmente — sejam focadas e objetivas
- **Commit no repositorio:** O arquivo `.github/copilot-instructions.md` deve ser commitado para que toda a equipe se beneficie
- **Separe por escopo:** Crie multiplos arquivos de instrucoes com diferentes padroes `applyTo` (ex: um para TypeScript, outro para testes)
- **Teste na pratica:** Use o modo **Ask** do chat para verificar se o Copilot esta seguindo suas instrucoes antes de depender delas

---

## Resultado esperado

Ao final deste lab voce deve ter:

- O arquivo `.github/copilot-instructions.md` criado na raiz do seu projeto
- Instrucoes de usuario configuradas no `settings.json` do VS Code
- Confirmado via chat que o Copilot esta reconhecendo e aplicando as instrucoes
- Gerado ao menos um trecho de codigo que reflete as convencoes definidas

---

## Recursos

- [Adicionar instrucoes personalizadas ao GitHub Copilot](https://docs.github.com/pt/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot)
- [Sobre instrucoes personalizadas para o GitHub Copilot](https://docs.github.com/pt/copilot/customizing-copilot/about-customizing-github-copilot)
- [Configuracoes do Copilot no VS Code](https://code.visualstudio.com/docs/copilot/copilot-settings)
