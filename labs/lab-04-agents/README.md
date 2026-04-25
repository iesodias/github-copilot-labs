# Lab 04 — Criando Agentes do Copilot

## Objetivo

Aprender a criar e usar agentes especializados do GitHub Copilot que trabalham juntos para automatizar fluxos complexos de desenvolvimento. Os agentes neste lab são uma tradução direta do projeto [ultralight](https://github.com/burkeholland/ultralight).

---

## Pre-requisitos

- [ ] Lab 03 concluído (Custom Instructions funcionando)
- [ ] VS Code com extensão GitHub Copilot instalada
- [ ] Uma pasta aberta no VS Code (recomenda-se este repositório)
- [ ] Entendimento básico de Markdown

---

## Passo a passo

### Passo 1 — Entenda os 4 agentes

O projeto inclui 4 agentes especializados que trabalham em coordenação:

| Agente | Papel | Modelo | Função |
|--------|-------|--------|---------|
| **Orquestrador** | Maestro | Claude Sonnet 4.6 | Divide tarefas complexas em fases, delega para agentes em paralelo |
| **Planejador** | Pesquisador | Claude Opus 4.6 | Pesquisa o codebase, cria planos técnicos detalhados |
| **Codificador** | Implementador | GPT-5.3-Codex | Escreve código seguindo princípios obrigatórios |
| **Designer** | UI/UX | Claude Opus 4.6 | Cria designs, layouts, estilos e interfaces |

### Fluxo de trabalho

```
Usuário pede: "Adicione autenticação ao app"
    ↓
Orquestrador analisa a tarefa
    ↓
├─ Chama Planejador → "Crie um plano de implementação"
│
├─ Planejador pesquisa patterns no codebase
│  e cria plano estruturado
│
├─ Orquestrador executa em fases paralelas:
│  ├─ Codificador implementa API
│  ├─ Codificador cria testes
│  └─ Designer cria UI de login
│
└─ Resultado: Feature completa, testada e com UI
```

---

### Passo 2 — Instale os agentes no VS Code

1. Abra a paleta de comandos: `Ctrl+Shift+P` / `Cmd+Shift+P`

2. Procure por **"Chat: Open Customizations"** e abra

3. Vá até a aba **Agents**

4. Clique em **"New Agent (Workspace)"**

5. Para cada arquivo em `agents/`:
   - Selecione `agents/orquestrador.agent.md`
   - Clique em "Create"
   - Repita para: planejador, codificador, designer

6. Configure as ferramentas necessárias em cada agente:
   - Orquestrador: `read`, `agent`, `memory`
   - Planejador: `search`, `read`, `web`, `context7`
   - Codificador: `search`, `read`, `edit`, `create`, `context7`
   - Designer: `read`, `edit`, `web`

---

### Passo 3 — Teste com uma tarefa simples

1. Abra o Copilot Chat: `Ctrl+Alt+I` / `Ctrl+Cmd+I`

2. Digite um prompt:
   ```
   @orquestrador Crie um componente de tema escuro (dark mode) para este projeto
   ```

3. O Orquestrador deve:
   - Chamar o Planejador para criar um plano
   - Analisar o plano em fases
   - Delegar tarefas para Codificador e Designer em paralelo
   - Reportar progress

---

### Passo 4 — Entenda cada agente em detalhe

Abra cada arquivo para entender seu papel:

#### `orquestrador.agent.md`
- Divide tarefas em fases
- Executa tarefas em paralelo quando possível
- Previne conflitos de arquivo com atribuição explícita
- **Nunca** implementa código por si mesmo

#### `planejador.agent.md`
- Pesquisa o codebase antes de planejar
- Verifica documentação com `#context7`
- Cria planos com: resumo, passos, casos extremos, questões abertas
- **Nunca** escreve código

#### `codificador.agent.md`
- Escreve código seguindo 9 princípios obrigatórios
- Usa `#context7` para verificar documentação de libraries
- Foca em estrutura clara, nomes descritivos, regenerabilidade
- Implementa código de produção

#### `designer.agent.md`
- Especialista em UI/UX e design
- Toma decisões de design
- Prioriza experiência do usuário sobre restrições técnicas

---

### Passo 5 — Teste cada agente individualmente

#### Teste o Planejador

```
@planejador Crie um plano para adicionar validação de formulário ao projeto
```

Espere:
- Pesquisa do codebase
- Plano estruturado com passos
- Casos extremos identificados

#### Teste o Codificador

```
@codificador Implemente um hook useForm() que inclui validação de email e password
```

Espere:
- Código com type hints
- Nomes descritivos
- Princípios de regenerabilidade

#### Teste o Designer

```
@designer Crie a UI de um formulário de login responsivo (mobile-first)
```

Espere:
- HTML/CSS acessível
- Design mobile-first
- Componentes reutilizáveis

---

### Passo 6 — Crie um workflow multi-agente

Solicite uma tarefa complexa:

```
@orquestrador

Quero adicionar um tema escuro (dark mode) ao aplicativo web.
Isso deve incluir:
- Toggle de tema no header
- Persistência de preferência em localStorage
- Suporte a CSS variables para cores
- Design responsivo

Por favor, divida isso em fases e implemente.
```

O Orquestrador deve:
1. Chamar Planejador → Criar plano
2. Analisar plano → Identificar fases
3. Delegar em paralelo:
   - Fase 1: Designer cria paleta de cores
   - Fase 2: Codificador + Designer (paralelo)
     - Codificador: contexto de tema, toggle, persistência
     - Designer: componentes UI
   - Fase 3: Codificador aplica tema aos componentes

---

### Passo 7 — Integre em seu workflow

Os agentes podem ser salvos em `.github/agents/` ou `.copilot/agents/` para que toda a equipe acesse:

```bash
# Copie para seu projeto
cp -r agents/ .github/

# Commit e compartilhe
git add .github/agents/
git commit -m "Add Ultralight agents (translated to Portuguese)"
```

Então qualquer colega que abra o projeto pode usar:
```
@orquestrador [tarefa complexa]
```

---

## Dicas Importantes

- **Orquestrador primeiro**: Sempre use o Orquestrador para tarefas complexas — ele coordena tudo
- **Pesquise antes**: Planejador sempre pesquisa antes de planejar — deixe ele fazer seu trabalho
- **Especifique o quê, não como**: "Crie um botão" não "Use React Hook com useState"
- **Confie em especialistas**: Designer faz design melhor que Codificador — deixe ele decidir
- **Paralelize quando possível**: Orquestrador faz isso automaticamente
- **Use #context7**: Todos os agentes usam #context7 para documentação atualizada
- **Testes junto**: Codificador escreve testes junto com código
- **Nomes descritivos**: Nomes de arquivo, funções, variáveis claros e explícitos

---

## O Projeto Ultralight

Este lab usa os 4 agentes do projeto [Ultralight](https://github.com/burkeholland/ultralight):

> A multi-agent orchestration framework for VS Code. Uses the best AI model for every task — Claude Sonnet 4.6 orchestrates, Claude Opus 4.6 plans and designs, and GPT-5.3-Codex codes.

- **Orchestrator** (Orquestrador) — Coordena tarefas
- **Planner** (Planejador) — Pesquisa e planeja
- **Coder** (Codificador) — Implementa
- **Designer** (Designer) — Design UI/UX

Todos os agentes estão **traduzidos para português** neste lab, mantendo 100% de fidelidade com os originais.

---

## Resultado esperado

Ao final deste lab você deve ter:

- ✅ Entendido como agentes especializados trabalham
- ✅ Instalado os 4 agentes no VS Code
- ✅ Testado cada agente individualmente
- ✅ Criado um workflow multi-agente completo
- ✅ Vivenciado tarefas complexas sendo decompostas em fases paralelas
- ✅ Visto código de produção gerado automaticamente

---

## Recursos

- [Ultralight Framework](https://github.com/burkeholland/ultralight)
- [Criando agentes customizados no Copilot](https://code.visualstudio.com/docs/copilot/customization/custom-agents)
- [Documentação de agents do VS Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- [GitHub Copilot Documentation](https://docs.github.com/copilot)
