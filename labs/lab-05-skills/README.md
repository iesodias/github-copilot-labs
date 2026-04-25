# Lab 05 — Criando Agent Skills

## Objetivo

Aprender a criar e configurar Agent Skills para estender as capacidades do GitHub Copilot com funcionalidades reutilizáveis que podem ser compartilhadas com toda a equipe de desenvolvimento.

---

## Pre-requisitos

- [ ] Lab 04 concluído (Agentes do Copilot funcionando)
- [ ] VS Code com extensões GitHub Copilot e GitHub Copilot Chat instaladas
- [ ] Uma pasta aberta no VS Code (recomenda-se este repositório)
- [ ] Entendimento básico de Markdown e YAML
- [ ] Noção de o que são Custom Instructions (Lab 03)

---

## Passo a passo

### Passo 1 — Entenda o que são Agent Skills

Agent Skills são funcionalidades reutilizáveis que você pode registrar no GitHub Copilot para que ele as use automaticamente em conversas e tarefas. Diferem das Custom Instructions:

| Característica | Custom Instructions | Agent Skills |
|---|---|---|
| **Escopo** | Aplica-se globalmente ao Copilot | Específico para um agente ou contexto |
| **Ativação** | Sempre ativa | Ativada quando relevante ou invocada |
| **Reutilização** | Pessoal ao usuário | Compartilhável com equipe via repositório |
| **Direcionamento** | Regras gerais de comportamento | Funcionalidades discretas e específicas |
| **Exemplo** | "Sempre use type hints em Python" | "Analisar métricas de performance CSS" |

> **Dica:** Pense em Agent Skills como "superpoderes" para o Copilot que você pode ligar/desligar e compartilhar com o time.

Agent Skills são armazenadas em um arquivo `SKILL.md` com frontmatter YAML que descreve:
- Nome e descrição
- Se é invocável pelo usuário
- Quais ferramentas pode usar
- Dicas de como usá-lo

---

### Passo 2 — Aprenda a estrutura do SKILL.md

Cada Agent Skill é um arquivo Markdown com frontmatter YAML. Aqui está a estrutura completa:

```yaml
---
name: Nome da Skill
description: Descrição breve do que a skill faz
user-invocable: true
argument-hint: (opcional) Dica de como invocar
allowed-tools:
  - tool1
  - tool2
---

# Instruções da Skill

Aqui você escreve as instruções e regras que o Copilot deve seguir
quando esta skill está ativa.

## Padrões e melhores práticas

Exemplos e padrões específicos do domínio...

## Casos de uso

Quando e como usar esta skill...
```

**Campos YAML explicados:**

- **name:** Nome da skill (curto, descritivo) — ex: "CSS Styling Guide"
- **description:** O que a skill faz em uma frase — ex: "Guia completo para estilizar componentes CSS"
- **user-invocable:** true/false — Se o usuário pode invocar manualmente com `#skill-name`
- **argument-hint:** (Opcional) Dica para o usuário — ex: "(componente|layout|tema)"
- **allowed-tools:** Lista de ferramentas que a skill pode usar — ex: `[read, search, edit]`

> **Dica:** A seção Markdown após `---` é o "coração" da skill — é aqui que você ensina ao Copilot o que fazer.

---

### Passo 3 — Entenda a organização de Skills no repositório

Agent Skills devem ser organizadas em uma estrutura padrão dentro do seu projeto:

```
meu-projeto/
├── .github/
│   └── skills/
│       ├── css-styling-guide/
│       │   ├── SKILL.md
│       │   ├── examples/
│       │   │   ├── bem-example.css
│       │   │   ├── tailwind-example.css
│       │   │   └── css-modules-example.css
│       │   └── resources/
│       │       ├── bem-guide.md
│       │       └── naming-conventions.md
│       ├── api-documentation/
│       │   ├── SKILL.md
│       │   └── examples/
│       └── testing-patterns/
│           ├── SKILL.md
│           └── examples/
```

**Convenções:**
- Pasta: `.github/skills/skill-name/`
- Arquivo principal: `SKILL.md`
- Exemplos: `examples/` (com múltiplos patterns)
- Referências: `resources/` (documentação adicional)

> **Dica:** Nomeie as pastas com kebab-case (letras minúsculas com hífens), ex: `css-styling-guide`, `react-patterns`, `testing-strategies`.

---

### Passo 4 — Estude o exemplo de CSS Styling Guide

Abra o arquivo de exemplo em `starter/css-styling-guide/` para ver uma skill completa:

1. Examine o `SKILL.md`:
   - Note o frontmatter YAML no topo
   - Leia como as instruções são estruturadas
   - Veja como exemplos são referenciados

2. Observe os três arquivos de exemplo em `examples/`:
   - `bem-example.css` — Padrão BEM (Block Element Modifier)
   - `tailwind-example.css` — Framework Tailwind CSS
   - `css-modules-example.css` — CSS Modules

3. Entenda quando usar cada abordagem:
   - **BEM:** Componentes reutilizáveis, sem dependência de ferramentas
   - **Tailwind:** Desenvolvimento rápido com utility classes
   - **CSS Modules:** Isolamento de estilos, sem conflitos globais

> **Dica:** Uma boa skill inclui 2-3 exemplos práticos dos padrões que descreve.

---

### Passo 5 — Explore os 3 padrões CSS em detalhes

#### BEM (Block Element Modifier)

```css
/* Classes estruturadas: .bloco__elemento--modificador */
.button { }
.button__icon { }
.button--primary { }
.button--primary:hover { }
```

**Quando usar:**
- Componentes em vanilla CSS
- Projetos sem framework
- Padrões complexos com muitas variações

#### Tailwind CSS

```html
<!-- Classes utilitárias do Tailwind -->
<button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
  Clique aqui
</button>
```

**Quando usar:**
- Prototipagem rápida
- Projetos com Tailwind configurado
- Design systems com tokens

#### CSS Modules

```css
/* styles.module.css */
.button {
  background: blue;
}
.primary {
  color: white;
}
```

```javascript
// component.js
import styles from './styles.module.css';
export function Button() {
  return <button className={styles.button}></button>;
}
```

**Quando usar:**
- Projetos React com CSS Modules
- Evitar conflitos de nomes globais
- Componentes isolados

---

### Passo 6 — Crie sua própria skill

Agora você vai criar uma skill simples. Siga estes passos:

#### 1. Crie a pasta

```bash
mkdir -p .github/skills/minha-primeira-skill/examples
```

#### 2. Crie o arquivo SKILL.md

```bash
cat > .github/skills/minha-primeira-skill/SKILL.md << 'EOF'
---
name: Minha Primeira Skill
description: Uma skill simples de teste para aprender o conceito
user-invocable: true
argument-hint: (componente|padrão|exemplo)
allowed-tools:
  - read
  - search
---

# Minha Primeira Skill

Esta skill ensina padrões básicos de código limpo.

## Princípios

1. **Nomes descritivos:** Variáveis e funções têm nomes que explicam sua intenção
2. **Função única:** Cada função faz uma coisa bem
3. **Sem duplicação:** DRY — Don't Repeat Yourself

## Exemplo correto

```javascript
// Bom: nomes descritivos, responsabilidade única
function calcularPrecoComImposto(preco, taxa) {
  return preco * (1 + taxa);
}

// Bom: função reutilizável
function aplicarDesconto(valor, percentualDesconto) {
  return valor * (1 - percentualDesconto / 100);
}
```

## Exemplo incorreto

```javascript
// Ruim: nomes genéricos, múltiplas responsabilidades
function calc(p, t, d) {
  return (p * (1 + t)) * (1 - d);
}
```

## Quando usar

Use esta skill quando o Copilot estiver gerando código e você quiser:
- Melhorar legibilidade
- Refatorar código duplicado
- Ensinar padrões de boas práticas
EOF
```

#### 3. Crie um arquivo de exemplo

```bash
cat > .github/skills/minha-primeira-skill/examples/exemplo-bom.js << 'EOF'
// Exemplo de código seguindo a skill "Minha Primeira Skill"

// Bom: Nomes descritivos indicam claramente o propósito
const usuarioEstaAutenticado = verificarToken(token);
const temPermissao = usuarioEstaAutenticado && usuario.role === 'admin';

// Bom: Funções pequenas com responsabilidade única
function verificarToken(token) {
  return token && token.validade > Date.now();
}

function buscarDadosUsuario(userId) {
  // Apenas busca dados
  return fetch(`/api/users/${userId}`);
}

function procesarDados(dados) {
  // Apenas processa
  return dados.filter(item => item.ativo);
}

// Reutilização em vez de duplicação
const usuariosAtivos = procesarDados(usuarios);
EOF
```

> **Dica:** Sempre inclua exemplos práticos — eles ajudam o Copilot e o usuário a entender a skill rapidamente.

---

### Passo 7 — Teste sua skill com Copilot Chat

Agora vamos validar que a skill funciona:

#### Verificação 1: Estrutura básica

```bash
# Verifique se os arquivos existem
ls -la .github/skills/minha-primeira-skill/
ls -la .github/skills/minha-primeira-skill/examples/
```

Você deve ver:
- `SKILL.md` — arquivo principal
- `examples/exemplo-bom.js` — arquivo de exemplo

#### Verificação 2: YAML frontmatter válido

Abra o `SKILL.md` e verifique se:
- Começa com `---`
- Tem `name:`, `description:`, `user-invocable:`, `allowed-tools:`
- Termina com `---`
- O Markdown depois está bem formatado

#### Verificação 3: Teste no Copilot Chat

1. Abra o Copilot Chat: `Ctrl+Alt+I` / `Ctrl+Cmd+I`

2. Digite um prompt que referencia a skill:
   ```
   Você tem acesso à minha skill "Minha Primeira Skill".
   Agora refatore este código seguindo seus princípios:
   
   function calc(p, t) {
     return p * t;
   }
   ```

3. O Copilot deve:
   - Reconhecer que a skill existe
   - Aplicar os padrões descritos
   - Gerar nomes descritivos
   - Explicar as melhorias

#### Verificação 4: Checklist de validação

Use este checklist para validar sua skill:

- [ ] Arquivo `SKILL.md` existe e está bem nomeado
- [ ] Frontmatter YAML é válido (começa e termina com `---`)
- [ ] `name` é descritivo e único
- [ ] `description` cabe em uma frase
- [ ] `user-invocable` está definido (true ou false)
- [ ] `allowed-tools` lista as ferramentas corretas
- [ ] Existe conteúdo Markdown após o YAML
- [ ] Há exemplos práticos em `examples/`
- [ ] Exemplos estão em linguagem apropriada (js, css, py, etc)
- [ ] Não há erros de digitação

---

## Dicas Importantes

- **Reutilização em equipe:** Armazene skills em `.github/skills/` para que todo o time acesse
- **Nomes únicos:** Use nomes que não conflitem com outras skills — prefixe se necessário
- **Exemplos são ouro:** Quantos mais exemplos práticos, melhor o Copilot entende a skill
- **YAML válido:** Erros no YAML quebram a skill — use validadores online se necessário
- **Documentação clara:** Escreva como se estivesse ensinando um colega
- **Versionamento:** Commite suas skills no Git para rastreabilidade
- **Iteração:** Comece simples e expanda conforme a skill for usada
- **Testes práticos:** Sempre teste no Chat antes de compartilhar com o time

---

## Resultado esperado

Ao final deste lab você deve ter:

- Entendido a diferença entre Custom Instructions e Agent Skills
- Aprendido a estrutura de um arquivo SKILL.md e seus campos YAML
- Explorado o exemplo prático de CSS Styling Guide com 3 padrões
- Criado sua própria skill simples com frontmatter válido
- Testado a skill no Copilot Chat
- Compreendido como compartilhar skills com a equipe via repositório
- Reconhecido quando e como usar Agent Skills em seu fluxo de trabalho

---

## Recursos

- [Documentação oficial: Agent Skills](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- [Criando agentes customizados no Copilot](https://code.visualstudio.com/docs/copilot/customization/custom-agents)
- [GitHub Copilot Documentation](https://docs.github.com/copilot)
- [YAML Specification](https://yaml.org)
- [BEM — Block Element Modifier](http://bem.info)
- [Tailwind CSS Official](https://tailwindcss.com)
