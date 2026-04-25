/**
 * Exemplo de componente React com CSS Modules
 * Demonstra escopo automático de CSS e type-safety com TypeScript
 */

import React, { useState } from 'react';
import styles from './Card.module.css';

interface CardProps {
  title: string;
  description: string;
  variant?: 'primary' | 'success' | 'error' | 'warning';
  interactive?: boolean;
  onAction?: () => void;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  variant = 'primary',
  interactive = false,
  onAction,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Construir classes dinamicamente com segurança de tipo
  const getCardClasses = (): string => {
    const baseClass = styles.card;
    const variantClass = styles[`card--${variant}`];
    const interactiveClass = interactive ? styles['card--interactive'] : '';

    return [baseClass, variantClass, interactiveClass]
      .filter(Boolean)
      .join(' ');
  };

  return (
    <div
      className={getCardClasses()}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={interactive ? onAction : undefined}
      role={interactive ? 'button' : 'article'}
      tabIndex={interactive ? 0 : -1}
    >
      {/* Cabeçalho do cartão */}
      <header className={styles.card__header}>
        <h2 className={styles.card__title}>{title}</h2>
      </header>

      {/* Corpo do cartão */}
      <main className={styles.card__body}>
        <p className={styles.card__text}>{description}</p>

        {/* Indicador de status do hover */}
        {isHovered && interactive && (
          <div className={styles.card__status}>
            Clique para interagir
          </div>
        )}
      </main>

      {/* Footer com botões */}
      <footer className={styles.card__footer}>
        <button
          className={styles.card__button}
          onClick={(e) => {
            e.stopPropagation();
            console.log('Botão primário clicado');
          }}
        >
          Ação
        </button>
        <button
          className={`${styles.card__button} ${styles['card__button--secondary']}`}
          onClick={(e) => {
            e.stopPropagation();
            console.log('Botão secundário clicado');
          }}
        >
          Cancelar
        </button>
      </footer>
    </div>
  );
};

/**
 * Componente de exemplo: CardGrid
 * Demonstra composição de múltiplos Cards com estilos modulares
 */
export const CardGrid: React.FC = () => {
  const cards: CardProps[] = [
    {
      title: 'Cartão Primário',
      description: 'Este é um cartão com variação primária. Use para ações principais.',
      variant: 'primary',
      interactive: true,
      onAction: () => alert('Ação primária acionada!'),
    },
    {
      title: 'Cartão de Sucesso',
      description: 'Indica uma operação bem-sucedida ou um estado positivo.',
      variant: 'success',
      interactive: false,
    },
    {
      title: 'Cartão de Erro',
      description: 'Use para exibir erros ou informações críticas.',
      variant: 'error',
      interactive: true,
      onAction: () => alert('Ação de erro acionada!'),
    },
    {
      title: 'Cartão de Aviso',
      description: 'Alertas e informações importantes aparecem aqui.',
      variant: 'warning',
      interactive: false,
    },
  ];

  return (
    <div className={styles.cardGrid}>
      <h1 className={styles.gridTitle}>Grade de Cartões com CSS Modules</h1>

      <div className={styles.gridContainer}>
        {cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            description={card.description}
            variant={card.variant}
            interactive={card.interactive}
            onAction={card.onAction}
          />
        ))}
      </div>

      {/* Explicação de CSS Modules */}
      <section className={styles.explanation}>
        <h2 className={styles.explanationTitle}>Por que CSS Modules?</h2>

        <ul className={styles.explanationList}>
          <li className={styles.explanationItem}>
            <strong>Escopo automático:</strong> Classes CSS são automaticamente transformadas em nomes únicos, evitando conflitos.
          </li>
          <li className={styles.explanationItem}>
            <strong>Type-safe:</strong> Com TypeScript, você obtém autocompletar e verificação de tipos para nomes de classe.
          </li>
          <li className={styles.explanationItem}>
            <strong>Fácil de debugar:</strong> Classes geradas têm rastreabilidade clara até o componente de origem.
          </li>
          <li className={styles.explanationItem}>
            <strong>Sem conflitos globais:</strong> Cada componente tem seus próprios estilos encapsulados.
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Card;
