# Convenções de Nomenclatura em CSS

Este documento detalha as convenções de nomenclatura para cada metodologia de CSS, ajudando você a manter consistência e legibilidade.

## BEM (Block Element Modifier) - Regras de Nomenclatura

| Conceito | Padrão | Exemplo | Descrição |
|----------|--------|---------|-----------|
| **Block** | lowercase | `card`, `button`, `navbar` | Componente independente. Sempre palavra única ou kebab-case. |
| **Element** | `block__element` | `card__header`, `navbar__logo` | Parte do bloco, sempre precedida por `__` duplo. |
| **Modifier** | `block--modifier` ou `block__element--modifier` | `button--primary`, `card__header--sticky` | Variação de estado, sempre precedida por `--` duplo. |
| **Pseudo-classes** | Sem modificador adicional | `.button:hover` | Use CSS nativo, não BEM. |
| **Múltiplos modificadores** | Combine classes | `class="card card--primary card--compact"` | Aplique várias classes no HTML. |

### Exemplos de BEM

```css
/* Block */
.card { }

/* Element */
.card__header { }
.card__body { }
.card__footer { }

/* Modifier no bloco */
.card--active { }
.card--disabled { }

/* Modifier no elemento */
.card__header--sticky { }
.card__button--large { }

/* Pseudo-classe (sem modificador) */
.card:hover { }
.card__button:focus { }
```

### Anti-padrões em BEM

| Evite | Motivo | Use em vez disso |
|-------|--------|-----------------|
| `.card_header` (underscore único) | Confunde com elemento. | `.card__header` |
| `.card-primary` (hífen único) | Confunde com bloco diferente. | `.card--primary` |
| `.card__header__title__text` (aninhamento profundo) | Muito específico, difícil de manter. | `.card__title` |
| `#card-main` (ID) | Especificidade alta, não reutilizável. | `.card` |
| `.card header` (seletor composto) | Frágil, quebra com markup. | `.card__header` |

---

## Tailwind CSS - Convenção de Nomes

| Categoria | Padrão | Exemplos | Notas |
|-----------|--------|----------|-------|
| **Cores** | `color-{number}` | `bg-blue-500`, `text-red-700` | Números 50-950 indicam intensidade. |
| **Tamanho** | `size-{value}` | `w-full`, `h-screen`, `p-4` | Use escala pré-definida (0, 1, 2, ..., 96). |
| **Responsive** | `breakpoint:utility` | `md:w-1/2`, `lg:text-lg` | Breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`. |
| **Estado** | `state:utility` | `hover:bg-blue-600`, `focus:outline` | Estados: `hover`, `focus`, `active`, `disabled`. |
| **Dark mode** | `dark:utility` | `dark:bg-gray-900`, `dark:text-white` | Requer `darkMode: 'class'` em config. |
| **Pseudo** | `first:`, `last:`, `odd:` | `first:pt-0`, `odd:bg-gray-100` | Aplicáveis a elementos filhos. |

### Exemplos de Tailwind

```html
<!-- Cores com escala -->
<div class="bg-blue-500 text-white border border-blue-200">

<!-- Responsive -->
<div class="w-full md:w-1/2 lg:w-1/4">

<!-- Estados e dark mode -->
<button class="bg-blue-600 hover:bg-blue-700 dark:bg-blue-800 dark:hover:bg-blue-900">

<!-- Espaçamento -->
<div class="p-4 md:p-6 lg:p-8">

<!-- Flex responsive -->
<div class="flex flex-col md:flex-row gap-4">
```

### Anti-padrões em Tailwind

| Evite | Motivo | Use em vez disso |
|-------|--------|-----------------|
| Classes dinâmicas em strings | Tailwind não consegue varrer. | Use strings literais em seus arquivos. |
| `w-[500px]` (valores arbitrários) em excesso | Quebra consistência do design. | Use escala pré-definida: `w-96`. |
| Aninhamento de `@apply` profundo | Reduz benefício de utility-first. | Mantenha componentes simples. |
| Temas inline | Difícil manter. | Centralize em `tailwind.config.js`. |

---

## CSS Modules - Padrões de Nomenclatura

| Padrão | Exemplo | Descrição |
|--------|---------|-----------|
| **Classe base** | `card`, `button`, `input` | PascalCase para componentes, camelCase para utilitários. |
| **Elemento** | `cardHeader`, `buttonText` | camelCase: `nomeComponente + nomeParte`. |
| **Modificador** | `buttonPrimary`, `cardHovered` | camelCase: `nomeBase + nomeModificador`. |
| **Estado** | `isActive`, `isDisabled`, `hasError` | Prefixo semântico: `is*`, `has*`, `can*`. |
| **Utilitários** | `flex`, `grid`, `hidden`, `textCenter` | Nomes descritivos em camelCase. |

### Exemplo com CSS Modules

```typescript
import styles from './Button.module.css';

// Uso seguro com TypeScript
<button className={styles.buttonPrimary}>
  {' '}
  {/* OK: styles.buttonPrimary existe */}
</button>
<button className={styles.buttonSecondary}>
  {/* OK */}
</button>
<button className={styles.isDisabled}>
  {/* OK: indica estado */}
</button>
```

```css
/* Button.module.css */
.button {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.buttonPrimary {
  background-color: #0066cc;
  color: white;
}

.buttonSecondary {
  background-color: #f0f0f0;
  color: #333;
}

.isDisabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

---

## Comparação: BEM vs Tailwind vs CSS Modules

| Aspecto | BEM | Tailwind | CSS Modules |
|--------|-----|----------|-------------|
| **Estilo de nome** | `block__element--modifier` | `utility-value-state` | `camelCase` |
| **Legibilidade** | Alto | Médio (precisa conhecer utilitários) | Alto |
| **Consistência** | Manual | Automática | Manual |
| **Type-safety** | Não | Não (sem TypeScript plugin) | Sim |
| **Curva de aprendizado** | Baixa | Média | Baixa |
| **Tamanho de classe** | Médio (nome longo) | Pequeno (múltiplas classes) | Pequeno (importação) |

---

## Melhores Práticas

### 1. Consistência de Nomenclatura

Escolha **uma** convenção e mantenha em todo o projeto:

```css
/* BOM: Consistente */
.card__header { }
.card__body { }
.card__footer { }

/* RUIM: Misturado */
.card-header { } /* hífen em vez de duplo underscore */
.cardBody { } /* camelCase em vez de BEM */
.card_footer { } /* underscore em vez de duplo underscore */
```

### 2. Evitar Nomes Genéricos

```css
/* RUIM: Muito genérico, reutilizável em contextos errados */
.box { }
.container { }

/* BOM: Específico e descritivo */
.card { }
.cartContainer { }
```

### 3. Significado Semântico

```css
/* RUIM: Semântica fraca */
.big { }
.red { }

/* BOM: Semântica forte */
.button--primary { } /* "primário" não é cor ou tamanho */
.card--error { } /* descreve o propósito, não a aparência */
```

### 4. Evitar Prefixos Redundantes

```css
/* RUIM: Prefixo redundante */
.button-button-primary { }
.card-card-large { }

/* BOM */
.button--primary { }
.card--large { }
```

### 5. Responsividade com Tailwind

```html
<!-- RUIM: Breakpoint confuso -->
<div class="w-full m:w-1/2">

<!-- BOM: Breakpoint claro -->
<div class="w-full md:w-1/2">
```

---

## Checklist para Validação de Nomenclatura

- [ ] Todas as classes seguem a mesma convenção (BEM, Tailwind ou CSS Modules)
- [ ] Nomes descrevem o **propósito**, não a **aparência**
- [ ] Sem IDs para estilos (reserve para JavaScript)
- [ ] Nomes são pronunciáveis e compreensíveis
- [ ] Sem números mágicos nos nomes (ex: `.box2` é ruim; `.box--secondary` é bom)
- [ ] Estrutura hierárquica é clara e rastreável
- [ ] Modificadores são diferenciadíveis de blocos/elementos
- [ ] Documentação explica a convenção escolhida

---

## Recursos Adicionais

- [Documentação BEM oficial](http://getbem.com/naming/)
- [Tailwind CSS Utility Classes](https://tailwindcss.com/docs/utility-first)
- [CSS Modules Specification](https://github.com/css-modules/css-modules)
