# Instruções do Copilot para este projeto

## Linguagem e tom

- Sempre responda em português (pt-BR)
- Use linguagem simples e direta, adequada para desenvolvedores iniciantes
- Prefira exemplos práticos a explicações teóricas longas

## Padrões de código

- Use nomes de variáveis e funções em inglês
- Prefira `const` e `let` em vez de `var` no JavaScript
- Sempre inclua tratamento de erros com try/catch em operações assíncronas
- Use `async/await` em vez de `.then()/.catch()` encadeados
- Escreva comentários apenas quando o código não for autoexplicativo

## Estrutura do projeto

- Coloque arquivos de utilitários na pasta `src/utils/`
- Coloque testes na pasta `tests/` espelhando a estrutura de `src/`
- Use o prefixo `test_` nos nomes dos arquivos de teste

## Testes

- Escreva testes para todas as funções publicas
- Use a biblioteca de testes ja configurada no projeto (nao adicione novas)
- Cada teste deve ter um unico objetivo — evite testar multiplas coisas no mesmo bloco

## O que evitar

- Nao use `any` em TypeScript — prefira tipos explícitos
- Nao gere código com dependencias externas sem antes verificar se ja existe uma solucao nativa
- Nao modifique arquivos de configuracao (`.env`, `tsconfig.json`, `package.json`) sem ser solicitado explicitamente
