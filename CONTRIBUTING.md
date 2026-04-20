# Contribuindo com o GitHub Copilot Labs

Obrigado pelo interesse em contribuir! 🎉

## Como adicionar um novo lab

1. Copie o template base:
   ```bash
   cp -r templates/lab-template labs/lab-XX-nome-do-lab
   ```

2. Edite o `README.md` do novo lab seguindo a estrutura do template.

3. Se o lab precisar de código inicial, coloque-o em `labs/lab-XX-nome-do-lab/starter/`.

4. Adicione imagens e GIFs em `labs/lab-XX-nome-do-lab/assets/`.

5. Atualize a tabela de labs no `README.md` raiz.

6. Abra um Pull Request com a descrição do que o lab ensina.

## Diretrizes

- Escreva as instruções em português (pt-BR)
- Mantenha cada lab **autocontido** — o participante não deve precisar ler outros labs para executá-lo (exceto pré-requisitos explícitos)
- Use capturas de tela ou GIFs sempre que ilustrar uma ação no editor
- Prefira exemplos simples e universais (evite depender de uma linguagem ou framework específico)
- Teste o lab do zero antes de submeter

## Estrutura de um lab

```
lab-XX-nome/
├── README.md      # Instruções completas
├── assets/        # Imagens e GIFs
└── starter/       # Código inicial (opcional)
```

## Código de Conduta

Seja respeitoso e inclusivo. Contribuições de todos os níveis de experiência são bem-vindas.
