# Lab 04 — Instruções de Arquivo com .instructions.md

## Objetivo

Aprender a criar e organizar instruções personalizadas específicas por tipo de arquivo usando .instructions.md, permitindo que o Copilot aplique convenções diferentes para Python, Frontend, Backend e testes automaticamente.

---

## Pre-requisitos

- [ ] Lab 03 concluído (Custom Instructions no VS Code)
- [ ] VS Code instalado (versão 1.90 ou superior)
- [ ] Extensão GitHub Copilot instalada e ativa
- [ ] Uma pasta de projeto aberta no VS Code
- [ ] Básico entendimento de glob patterns (caminhos com *)

---

## Passo a passo

### Passo 1 — Entenda instruções específicas por arquivo

As **.instructions.md** são diferentes das custom instructions globais. Enquanto `.github/copilot-instructions.md` aplica a todo o projeto, os arquivos `.instructions.md` aplicam-se apenas a arquivos que correspondem a um padrão (glob pattern).

**Diferenças principais:**

| Tipo | Escopo | Uso |
|---|---|---|
| `.github/copilot-instructions.md` | Todo o projeto | Padrões gerais que aplicam a tudo |
| `.instructions.md` | Arquivos específicos via glob | Regras que variam por tipo de arquivo ou pasta |

Por exemplo, você pode ter:
- `python.instructions.md` — aplica apenas a arquivos `*.py`
- `react.instructions.md` — aplica apenas a `src/components/**/*.jsx`
- `tests.instructions.md` — aplica apenas a `**/*.test.js`

O Copilot carrega automaticamente o arquivo correto baseado no arquivo que você está editando.

> **Dica:** Use `.instructions.md` quando você tem regras diferentes para partes diferentes do projeto. Por exemplo, regras de TypeScript para frontend, diferentes regras para testes, ou padrões específicos para Python.

---

### Passo 2 — Aprenda a estrutura YAML frontmatter

Cada arquivo `.instructions.md` começa com um bloco YAML obrigatório entre `---`. Este bloco define:

```yaml
---
name: 'Nome da Instrução'
description: 'Descrição breve do que esta instrução faz'
applyTo: 'padrão-glob-aqui'
---
```

**Campos do YAML:**

- **`name`** (opcional): Nome exibido na UI do VS Code. Se omitido, usa o nome do arquivo.
- **`description`** (opcional): Descrição breve mostrada ao passar o mouse na Chat view.
- **`applyTo`** (opcional): Padrão glob que define quais arquivos recebem as instruções. Se omitido, a instrução não é aplicada automaticamente, mas pode ser adicionada manualmente ao chat.

Exemplo completo:

```markdown
---
name: 'Python Styling'
description: 'Convenções de código para arquivos Python'
applyTo: '**/*.py'
---

# Padrões Python

## Nomenclatura
- Use snake_case para variáveis, funções e módulos
- Use UPPER_SNAKE_CASE para constantes
```

> **Dica:** O campo `applyTo` usa padrões glob. Leia o Passo 3 para entender como funcionam.

---

### Passo 3 — Domine glob patterns no campo applyTo

Glob patterns definem quais arquivos recebem as instruções. Aqui estão os padrões mais comuns:

**Padrões básicos:**

| Padrão | Significado | Exemplo |
|--------|-------------|---------|
| `**` | Todos os arquivos em qualquer pasta | Aplica a tudo |
| `**/*.py` | Todos os arquivos `.py` em qualquer profundidade | `main.py`, `src/utils.py` |
| `src/**/*.ts` | Todos os `.ts` dentro de `src` | `src/app.ts`, `src/models/user.ts` |
| `**/*.test.js` | Todos os arquivos de teste | `app.test.js`, `src/utils.test.js` |
| `frontend/**` | Toda pasta `frontend` | Qualquer arquivo dentro |
| `!**/*.min.js` | Exclui arquivos minificados | Aplica a todos EXCETO `.min.js` |

**Exemplos práticos:**

```
# Arquivos Python
**/*.py

# Testes
**/__tests__/**/*.js
**/*.test.{js,ts}
**/*.spec.{js,ts}

# Frontend React
src/components/**/*.{jsx,tsx}

# Backend
server/**/*.{js,ts}

# Config
**/{config,settings}/*.json
```

> **Dica:** Teste seus padrões glob antes de usar em produção. Se não tiver certeza, use `**` para aplicar a todos os arquivos e ajuste depois.

> **Dica:** Você pode combinar padrões com negações (`!`) para ter mais controle. Por exemplo: `src/**/*.js !src/**/*.min.js` (todos os JS em src, exceto minificados).

---

### Passo 4 — Crie instruções para arquivos Python

Agora vamos criar a primeira instrução específica. Siga estes passos:

1. Na raiz do seu projeto, crie a pasta `.github/instructions` (se não existir):

   #### Windows
   ```
   mkdir .github\instructions
   ```

   #### macOS / Linux
   ```
   mkdir -p .github/instructions
   ```

2. Dentro dessa pasta, crie o arquivo `python.instructions.md`

3. Adicione o seguinte conteúdo:

```markdown
---
name: 'Python Conventions'
description: 'Padrões de código para arquivos Python'
applyTo: '**/*.py'
---

# Convenções Python

## Estilo de Código
- Siga PEP 8 rigorosamente
- Use 4 espaços para indentação (nunca tabs)
- Linhas com máximo 88 caracteres (Black formatter)

## Type Hints
- Use type hints em todas as assinaturas de função
- Importe tipos do módulo `typing`
- Exemplo: `def processar_dados(items: list[str]) -> dict[str, int]:`

## Nomenclatura
- Use `snake_case` para nomes de funções, variáveis e módulos
- Use `UPPER_SNAKE_CASE` para constantes globais
- Prefixe membros privados com `_` (exemplo: `_processar_interno()`)

## Docstrings
- Escreva docstrings para todas as funções públicas
- Use formato Google ou NumPy
- Exemplo:
  ```python
  def calcular_media(notas: list[float]) -> float:
      """Calcula a média aritmética de uma lista de notas.
      
      Args:
          notas: Lista de valores numéricos
          
      Returns:
          A média dos valores fornecidos
      """
      return sum(notas) / len(notas)
  ```

## Tratamento de Erros
- Use `try/except` com exceções específicas, nunca genéricas
- Não use exceções para controle de fluxo
- Sempre registre erros com logging adequado
```

4. Salve o arquivo

> **Dica:** O Copilot carregará este arquivo automaticamente quando você abrir qualquer arquivo `.py`. Teste abrindo um arquivo Python e pedindo ao Copilot: "Quais instruções você está seguindo agora?"

---

### Passo 5 — Crie instruções para código Frontend

Agora vamos criar instruções específicas para React/Frontend:

1. Dentro da pasta `.github/instructions`, crie o arquivo `frontend.instructions.md`

2. Adicione o seguinte conteúdo:

```markdown
---
name: 'Frontend React Standards'
description: 'Padrões para componentes React e código Frontend'
applyTo: 'src/components/**/*.{jsx,tsx}'
---

# Padrões Frontend React

## Estrutura de Componentes
- Use componentes funcionais com hooks (nunca classes)
- Cada componente em um arquivo separado
- Componentes em PascalCase, arquivos em kebab-case
- Exemplo: componente `UserProfile` no arquivo `user-profile.jsx`

## Hooks e Estado
- Prefira `useState` e `useEffect` para gerenciar estado
- Extraia lógica complexa para custom hooks
- Use `useCallback` para funções passadas como props
- Limpe efeitos colaterais em funções de cleanup

## Props e Tipagem
- Defina interfaces TypeScript para props
- Marque props obrigatórias
- Forneça valores padrão onde apropriado
- Exemplo:
  ```typescript
  interface UserCardProps {
      name: string;
      email: string;
      onDelete?: (id: string) => void;
  }
  
  export const UserCard: React.FC<UserCardProps> = ({ name, email, onDelete }) => {
      // ...
  }
  ```

## Acessibilidade (a11y)
- Use elementos semânticos HTML (button, nav, main, etc.)
- Adicione `aria-label` em componentes sem texto visível
- Teste navegação por teclado com Tab
- Mantenha razão de contraste WCAG AA mínimo

## Performance
- Use `React.memo` para componentes que recebem mesmas props
- Divida componentes grandes em componentes menores
- Evite funções inline em componentes filhos
- Use lazy loading com `React.lazy()` para rotas

## Testes
- Escreva testes para todos os componentes
- Use React Testing Library (não Enzyme)
- Teste comportamento do usuário, não implementação
```

3. Salve o arquivo

> **Dica:** Este arquivo aplica apenas a arquivos dentro de `src/components/`. Se seu projeto tem estrutura diferente, ajuste o padrão `applyTo`.

---

### Passo 6 — Crie instruções para código Backend

Crie instruções específicas para o backend/API:

1. Dentro da pasta `.github/instructions`, crie o arquivo `backend.instructions.md`

2. Adicione o seguinte conteúdo:

```markdown
---
name: 'Backend API Standards'
description: 'Padrões para código servidor e APIs'
applyTo: 'server/**/*.{js,ts}'
---

# Padrões Backend e API

## Estrutura de Projeto
- Separe em camadas: routes, controllers, services, models
- Cada função com responsabilidade única
- Reutilize código via services e helpers

## Naming e Convenções
- Rotas em lowercase, separadas por hífens: `/api/users`, `/api/user-preferences`
- Funções de handler com sufixo Handler: `getUserHandler`, `createPostHandler`
- Serviços com sufixo Service: `UserService`, `EmailService`

## Tratamento de Erros
- Crie uma classe de erro customizada
- Sempre retorne status HTTP correto: 200, 400, 404, 500, etc.
- Nunca exponha stack traces para o cliente
- Exemplo:
  ```javascript
  class ApiError extends Error {
      constructor(message, statusCode = 500) {
          super(message);
          this.statusCode = statusCode;
      }
  }
  ```

## Validação de Input
- Valide todos os parâmetros de entrada
- Use biblioteca de validação (Joi, Zod, Yup)
- Retorne erros de validação com status 400
- Exemplo:
  ```javascript
  const schema = z.object({
      email: z.string().email(),
      age: z.number().min(18)
  });
  ```

## Autenticação e Autorização
- Use JWT para autenticação stateless
- Implemente refresh tokens com expiração curta
- Sempre valide autorização antes de retornar dados sensíveis
- Proteja endpoints sensíveis com middleware de auth

## Logging
- Use logger estruturado (Winston, Pino, Bunyan)
- Registre erros com contexto completo
- Nunca registre senhas, tokens ou dados sensíveis
- Exemplo: `logger.error('Falha ao buscar usuário', { userId, erro })`

## Database
- Use prepared statements ou ORM para evitar SQL injection
- Implemente índices para queries frequentes
- Sempre use transações para operações multi-step
```

3. Salve o arquivo

---

### Passo 7 — Crie instruções para arquivos de teste

Finalmente, crie instruções para testes:

1. Dentro da pasta `.github/instructions`, crie o arquivo `testing.instructions.md`

2. Adicione o seguinte conteúdo:

```markdown
---
name: 'Testing Standards'
description: 'Padrões para testes unitários e de integração'
applyTo: '**/*.test.{js,ts,jsx,tsx}'
---

# Padrões de Testes

## Estrutura de Testes
- Um arquivo de teste por arquivo de código
- Organize em blocos `describe` temáticos
- Use nomenclatura clara: `describe('UserService', () => { ... })`
- Cada teste foca em um comportamento específico

## Nomenclatura de Testes
- Comece com "should" ou "deve": `it('should return user by ID')`
- Seja descritivo sobre o comportamento esperado
- Evite testes genéricos como "should work"
- Exemplo: `it('deve lançar erro ao email já cadastrado', () => { ... })`

## Padrão AAA (Arrange, Act, Assert)
- **Arrange:** Configure dados e mocks necessários
- **Act:** Execute a função/comportamento testado
- **Assert:** Verifique que o resultado é correto
- Exemplo:
  ```javascript
  it('deve calcular média corretamente', () => {
      // Arrange
      const notas = [7, 8, 9];
      
      // Act
      const resultado = calcularMedia(notas);
      
      // Assert
      expect(resultado).toBe(8);
  });
  ```

## Cobertura de Testes
- Mantenha cobertura acima de 80%
- Teste casos de sucesso E de erro
- Teste edge cases (valores vazios, nulos, limites)
- Não teste código de terceiros, confie na biblioteca

## Mocks e Spies
- Mock apenas dependências externas (API, DB, filesystem)
- Use spies para verificar chamadas a funções
- Restaure mocks após cada teste com `afterEach`
- Exemplo:
  ```javascript
  jest.spyOn(UserService, 'buscarPorId').mockResolvedValue({ id: 1, name: 'João' });
  ```

## Testes Assincronos
- Use `async/await` em testes com operações assincronias
- Sempre retorne promises ou use `done()` callback
- Use `waitFor` para código assincronios complexos
- Exemplo:
  ```javascript
  it('deve buscar usuário da API', async () => {
      const usuario = await buscarUsuario(1);
      expect(usuario.name).toBe('João');
  });
  ```

## Isolamento de Testes
- Cada teste deve ser independente
- Não compartilhe estado entre testes
- Limpe dados de teste após cada teste
- Use `beforeEach` para setup comum
```

3. Salve o arquivo

> **Dica:** Este arquivo aplica automaticamente quando você abre qualquer arquivo de teste (`*.test.js`, `*.test.ts`, etc.). O Copilot usará essas convenções para sugerir testes melhores estruturados.

---

## Dicas

- **Organize por pasta:** Se tiver muitos arquivos `.instructions.md`, crie subpastas em `.github/instructions/frontend/`, `.github/instructions/backend/`, etc.

- **Teste cada instrução:** Abra um arquivo que corresponde ao padrão `applyTo` e pergunte ao Copilot: "Quais instruções você está usando agora?" para verificar se foi carregada.

- **Combine com global instructions:** Use `.github/copilot-instructions.md` para regras que aplicam a todos, e `.instructions.md` para especializações por arquivo.

- **Evite repetição:** Se regra é aplicável a todo o projeto, coloque em `.github/copilot-instructions.md`, não em múltiplos `.instructions.md`.

- **Use nomes descritivos:** Nomeie files claramente: `python.instructions.md`, `react.instructions.md`, etc. Evite nomes genéricos como `rules.md`.

- **Versione seus arquivos:** Commit seus `.instructions.md` no git para que todo o time siga as mesmas regras.

- **Atualize regularmente:** Conforme seu projeto evolui, revise e atualize as instruções para refletir novas convenções.

- **Padrão glob rápido:** Use `**` para "qualquer lugar" e `*` para "qualquer string nesta pasta", e `**/*.ext` para "arquivos com essa extensão".

---

## Resultado esperado

Ao final deste lab, você terá:

- Uma pasta `.github/instructions/` com 4 arquivos `.instructions.md`:
  - `python.instructions.md` — aplica a todos os arquivos `*.py`
  - `frontend.instructions.md` — aplica a componentes React em `src/components/**`
  - `backend.instructions.md` — aplica a código servidor em `server/**`
  - `testing.instructions.md` — aplica a testes `**/*.test.js`

- Compreensão de como glob patterns funcionam no campo `applyTo`

- Entendimento de que o Copilot carrega automaticamente as instruções corretas baseado no arquivo que você está editando

- Capacidade de criar novas instruções específicas para qualquer tipo de arquivo no seu projeto

- Mensagens do Copilot e sugestões de código que respeitam as convenções definidas em cada `.instructions.md`

---

## Recursos

- [VS Code - Custom Instructions Documentation](https://code.visualstudio.com/docs/copilot/customization/custom-instructions)
- [Glob Pattern Syntax Reference](https://en.wikipedia.org/wiki/Glob_(programming))
- [YAML Syntax Guide](https://yaml.org/start.html)
- [GitHub Copilot Official Docs](https://docs.github.com/copilot)
