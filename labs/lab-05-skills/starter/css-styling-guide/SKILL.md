---
name: 'css-styling-guide'
description: 'Guia para organizar CSS em projetos frontend com BEM, Tailwind e CSS Modules'
user-invocable: true
argument-hint: '[tipo-projeto] [preferir BEM|Tailwind|CSS Modules]'
---

# Guia de Estilos CSS

## Introdução

Este guia fornece uma abordagem estruturada para aplicar CSS em seus projetos frontend. Cobrimos três metodologias principais: BEM (Block Element Modifier), Tailwind CSS e CSS Modules. Cada uma tem seus pontos fortes e é adequada para diferentes contextos e equipes.

## Quando usar

1. **Projeto legado com estilos desorganizados** — Use BEM para trazer estrutura sem refatoração completa. BEM funciona bem com CSS puro e é fácil de aprender.

2. **Prototipagem rápida ou MVP** — Tailwind brilha aqui. Desenvolvimento rápido com utilitários prontos, reduzindo tempo de escrita de CSS customizado.

3. **Aplicação React/Vue em escala** — CSS Modules previnem conflitos de nomes e fornecem escopo automático, ideal para componentes reutilizáveis.

4. **Equipe distribuída precisa de consistência** — Tailwind com configuração centralizada garante que todos usem a mesma paleta de cores, espaçamento e tipografia.

## Não usar para

1. **Experiências altamente personalizadas com animações complexas** — Tailwind pode se tornar verboso. BEM ou CSS-in-JS são melhores para animações e efeitos avançados.

2. **Projetos que precisam de IE11** — Tailwind não suporta IE11. Use BEM com CSS puro ou CSS Modules com polyfills.

3. **Quando performance é crítica e bundle size importa** — CSS Modules podem aumentar o tamanho do bundle. BEM com CSS puro é mais leve.

## Conceitos principais

### BEM (Block Element Modifier)

**Metodologia de nomenclatura para CSS.** Cada classe segue o padrão:
- `Block` — componente independente (ex: `card`)
- `Element` — parte do bloco, sem independência (ex: `card__header`)
- `Modifier` — estado ou variação (ex: `card--active`)

Benefícios:
- Fácil de entender e comunicar
- Evita especificidade excessiva
- Reutilizável em múltiplos projetos

Desvantagens:
- Nomes de classe ficam longos
- Requer disciplina na nomenclatura

### Tailwind CSS

**Abordagem utility-first.** Aplicar utilitários CSS pequenos diretamente nas classes HTML.

Benefícios:
- Desenvolvimento muito rápido
- Prototipagem ágil
- Consistência automática de design
- Suporte excelente para responsive e dark mode

Desvantagens:
- Classes HTML podem ficar poluídas
- Curva de aprendizado para iniciantes
- Pode parecer verboso em markup complexo

### CSS Modules

**Escopar CSS automaticamente ao escopo de componentes.** Importar CSS como objetos JavaScript.

Benefícios:
- Sem conflitos de nomes
- Type-safe com TypeScript
- Fácil de debugar (classes geradas têm rastreabilidade)
- Funciona bem com React e Vue

Desvantagens:
- Requer build step (webpack, Vite)
- Menos adequado para HTML estático
- Requer aprendizado de sintaxe

## Abordagem passo a passo

### 1. Escolher a metodologia

Avalie seu projeto:
- Tamanho (pequeno, médio, grande)
- Framework (React, Vue, vanilla JS, none)
- Restrições de performance
- Preferência da equipe

### 2. Configurar o ambiente

**BEM:** Nenhuma configuração necessária. Comece a escrever CSS.

**Tailwind:** Instale via npm, configure `tailwind.config.js`, adicione diretivas ao CSS.

**CSS Modules:** Configure seu bundler (webpack, Vite) para processar módulos.

### 3. Estruturar os arquivos

```
src/
├── styles/
│   ├── bem/
│   │   ├── blocks/
│   │   ├── elements/
│   │   └── modifiers/
│   └── tailwind/
│       └── globals.css
├── components/
│   └── Card.tsx (import styles from './Card.module.css')
```

### 4. Implementar estilos

Veja os arquivos de exemplo neste diretório:
- `bem-example.css` — exemplo de BEM
- `tailwind-example.html` — exemplo de Tailwind
- `css-modules-example.tsx` — exemplo de CSS Modules

### 5. Validar e otimizar

Use a checklist abaixo para garantir qualidade.

## Padrões comuns com código

### Responsive Design

**BEM:**
```css
.card {
  width: 100%;
}
@media (min-width: 768px) {
  .card {
    width: 50%;
  }
}
```

**Tailwind:**
```html
<div class="w-full md:w-1/2 lg:w-1/3">
```

**CSS Modules (com SCSS):**
```scss
.card {
  width: 100%;
  @media (min-width: 768px) {
    width: 50%;
  }
}
```

### Estados e Variações

**BEM:**
```css
.button--primary { background: blue; }
.button--disabled { opacity: 0.5; }
.button:hover { background: darkblue; }
```

**Tailwind:**
```html
<button class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
```

### Temas (Dark Mode)

**Tailwind:**
```html
<div class="bg-white dark:bg-gray-900 text-black dark:text-white">
```

**BEM:**
```css
body.dark-theme .card {
  background: #1a1a1a;
  color: #ffffff;
}
```

## Checklist de validação

Antes de considerar seus estilos finalizados, verifique:

- [ ] Sem conflitos de nomenclatura (especialmente importante em BEM e estilos globais)
- [ ] Mobile-first: estilos base funcionam em telas pequenas
- [ ] Responsive: testado em breakpoints diferentes
- [ ] Performance: nenhuma animação desnecessária, sem reflow excessivo
- [ ] Acessibilidade: contraste suficiente, foco visível em elementos interativos
- [ ] Consistência: cores, espaçamento, tipografia seguem o design system
- [ ] DRY (Don't Repeat Yourself): sem duplicação de estilos similares
- [ ] Documentado: comentários explicam CSS não óbvio

## Troubleshooting

### Problema: Estilos não aparecem em CSS Modules

**Solução:** Verifique se o bundler está configurado corretamente. Certifique-se de importar o CSS: `import styles from './Button.module.css'` e usar `className={styles.button}`.

### Problema: Classe Tailwind não funciona

**Solução:** Verifique se a classe está na configuração de `content` em `tailwind.config.js`. Classes dinâmicas não funcionam em Tailwind; use strings literais.

### Problema: Especificidade muito alta em BEM

**Solução:** Você pode estar aninhando demais ou misturando BEM com seletores de tag. BEM deve manter especificidade baixa (apenas classes, sem ID ou seletores de tipo).

### Problema: Bundle tamanho crescendo com Tailwind

**Solução:** Use PurgeCSS/tree-shaking na build. Tailwind automaticamente remove utilitários não usados em produção.

## Recursos

- [BEM — Metodologia](http://getbem.com/)
- [Tailwind CSS — Documentação oficial](https://tailwindcss.com/docs)
- [CSS Modules — MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Cascade#cascade_layers)
- [Convenções de nomenclatura CSS](./resources/css-naming-conventions.md) — guia detalhado neste repositório
- [Exemplos BEM](./examples/bem-example.css)
- [Exemplos Tailwind](./examples/tailwind-example.html)
- [Exemplos CSS Modules](./examples/css-modules-example.tsx)
