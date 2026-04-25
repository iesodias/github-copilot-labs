# Guia de Prompts — GitHub Copilot CLI

## Objetivo

Criar uma aplicação simples chamada **DevOps Course Hub** usando GitHub Copilot CLI e agentes.

A aplicação deve incluir:

* Python com Flask
* HTML, CSS e JavaScript simples
* Dados em `courses.json`
* Dockerfile
* docker-compose.yml
* README.md

## Fluxo recomendado

1. Usar `/plan` para criar o planejamento
2. Implementar a primeira versão
3. Validar com `docker-compose up --build`
4. Aplicar melhorias pequenas e visuais
5. Aplicar uma melhoria técnica simples
6. Criar uma pipeline básica

## Prompt 1 — Planejamento com `/plan`

```text
/plan

Quero criar uma aplicação web simples chamada DevOps Course Hub.

A aplicação será um portfólio de cursos de tecnologia, com foco em DevOps, Cloud, Docker, Kubernetes, GitHub Actions, Engenharia de Plataforma e IA para DevOps.

Antes de implementar, crie um plano técnico simples para construir essa aplicação.

Requisitos:

- Usar Python com Flask
- Usar HTML, CSS e JavaScript puro
- Usar um arquivo courses.json como fonte de dados
- Criar uma página inicial com uma hero section
- Exibir cards de cursos
- Cada curso deve ter título, descrição, categoria, nível, tecnologias e link
- Criar busca simples por nome do curso ou tecnologia
- Criar filtro simples por categoria
- Criar requirements.txt
- Criar Dockerfile
- Criar docker-compose.yml
- Criar README.md

Critérios de aceite:

- A aplicação deve rodar localmente
- A aplicação deve rodar com docker-compose up --build
- A página inicial deve exibir os cursos do courses.json
- A busca deve funcionar
- O filtro por categoria deve funcionar

Entregue o plano com:

1. Estrutura de pastas
2. Arquivos que serão criados
3. Etapas de implementação
4. Como validar se funcionou
```

## Prompt 2 — Implementar primeira versão

```text
Implemente o plano aprovado.

Crie a primeira versão da aplicação DevOps Course Hub com Flask, HTML, CSS, JavaScript, courses.json, Dockerfile, docker-compose.yml e README.md.

Mantenha a implementação simples e fácil de entender.

Ao final, informe como executar com:

docker-compose up --build
```

## Validação após a primeira versão

Execute:

```bash
docker-compose up --build
```

Acesse:

```text
http://localhost:5000
```

Valide:

* A página abriu
* Os cursos aparecem
* A busca funciona
* O filtro funciona
* O container subiu sem erro

## Incrementos pequenos

## Incremento 1 — Ajuste visual pequeno

```text
Melhore apenas o visual dos cards dos cursos.

Requisitos:

- Melhorar espaçamento
- Adicionar sombra leve
- Melhorar bordas
- Destacar as tecnologias como badges
- Não alterar a lógica da aplicação
```

## Incremento 2 — Dark mode simples

```text
Adicione um dark mode simples.

Requisitos:

- Criar um botão para alternar entre modo claro e modo escuro
- Aplicar uma classe CSS no body
- Salvar a escolha no localStorage
- Não alterar as rotas do Flask
- Não alterar a estrutura do courses.json
```

## Incremento 3 — Curso em destaque simples

```text
Adicione uma seção de curso em destaque no topo da página.

Requisitos:

- Usar o primeiro curso do courses.json como destaque
- Exibir título, descrição e tecnologias desse curso
- Não alterar a estrutura do courses.json
- Não criar novas rotas
```

## Incremento 4 — Endpoint de health check

```text
Adicione um endpoint /health na aplicação Flask.

Requisitos:

- A rota deve retornar status 200
- A resposta deve ser JSON com status: ok
- Não alterar a página principal
- Atualizar o README.md com a forma de testar o endpoint
```

Validação:

```bash
curl http://localhost:5000/health
```

Resposta esperada:

```json
{
  "status": "ok"
}
```

## Incremento 5 — Teste simples do health check

```text
Adicione apenas um teste unitário para o endpoint /health usando pytest.

Requisitos:

- Criar a pasta tests se ela não existir
- Criar um teste para validar status code 200
- Validar que o JSON retorna status: ok
- Atualizar requirements.txt se necessário
- Não criar outros testes neste momento
```

Validação:

```bash
pytest
```

## Incremento 6 — GitHub Actions bem básico

```text
Crie uma pipeline simples de CI com GitHub Actions.

Requisitos:

- Criar o arquivo .github/workflows/ci.yml
- Rodar em push e pull_request para main
- Instalar dependências Python
- Executar pytest
- Não fazer build Docker neste momento
- Atualizar o README.md com uma explicação curta
```

## Incremento opcional — Build Docker na pipeline

Use apenas se sobrar tempo.

```text
Atualize a pipeline de CI para também fazer o build da imagem Docker.

Requisitos:

- Manter o job de testes existente
- Adicionar uma etapa docker build
- Não publicar a imagem em registry
- Apenas validar que o build funciona
```

## Sequência recomendada

## Caminho seguro

1. `/plan`
2. Implementar primeira versão
3. Rodar com Docker Compose
4. Melhorar visual dos cards
5. Adicionar dark mode simples
6. Adicionar `/health`
7. Criar um teste para `/health`
8. Criar CI básico com pytest

## Caminho com tempo extra

9. Adicionar build Docker na pipeline
10. Melhorar README

## O que evitar

Evite pedir tudo de uma vez:

```text
Adicione dark mode, estatísticas, testes, CI, health check, Docker healthcheck e melhore o README.
```

Esse tipo de prompt aumenta o risco de:

* Demorar muito
* Gerar mudanças grandes demais
* Quebrar algo que já estava funcionando
* Dificultar a explicação para a audiência

---

# Boas práticas para cada incremento

Depois de cada prompt, valide rapidamente:

```bash
docker-compose up --build
```

Ou, se o container já estiver rodando:

```bash
docker-compose restart
```

Para testes:

```bash
pytest
```

Para health check:

```bash
curl http://localhost:5000/health
```

---

# Resumo

O fluxo demonstra que o Copilot CLI pode apoiar várias etapas:

* Planejamento
* Criação da aplicação
* Containerização
* Melhoria visual
* Pequenas features
* Testes
* CI

Aplicar as mudanças em passos curtos facilita revisão, teste e correção.
