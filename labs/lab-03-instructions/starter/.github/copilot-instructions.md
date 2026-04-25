---
description: 'Convenções Python do projeto — padrões de código, testes e estrutura'
applyTo: '**/*.py'
---

# Instruções do Copilot para este projeto

## Linguagem e tom

- Sempre responda em português (pt-BR)
- Use linguagem simples e direta, adequada para desenvolvedores iniciantes
- Prefira exemplos práticos a explicações teóricas longas
- Inclua pequenos comentários explicativos em código complexo

## Padrões de código

### Nomenclatura e tipos
- Use nomes de variáveis e funções em `snake_case`
- Use `PascalCase` para nomes de classes
- Use `UPPER_SNAKE_CASE` para constantes
- Sempre adicione type hints nas assinaturas de funções (PEP 484)

### Boas práticas de codificação
- Use f-strings para formatação de strings em vez de `%` ou `.format()`
- Use `pathlib.Path` em vez de `os.path` para manipulação de caminhos
- Use o gerenciador de contexto `with` para abertura de arquivos
- Prefira `logging` em vez de `print` para mensagens de diagnóstico
- Escreva docstrings em funções e classes públicas no formato Google Style
- Escreva comentários apenas quando o código não for autoexplicativo

### Exemplo: Bom vs Ruim

**Bom:**
```python
from pathlib import Path
import logging

def read_config(config_path: str) -> dict:
    """Lê arquivo de configuração YAML.
    
    Args:
        config_path: Caminho para o arquivo de configuração.
    
    Returns:
        Dicionário com configurações.
    """
    path = Path(config_path)
    with open(path) as f:
        return yaml.safe_load(f)
```

**Ruim:**
```python
def read_config(config_path):
    f = open(config_path)
    return yaml.safe_load(f)  # Não fecha arquivo
```

## Estrutura do projeto

- Coloque o código-fonte na pasta `src/<nome_do_pacote>/`
- Coloque arquivos de utilitários em `src/<nome_do_pacote>/utils/`
- Coloque testes na pasta `tests/` espelhando a estrutura de `src/`
- Use o prefixo `test_` nos nomes dos arquivos e funções de teste
- Mantenha dependências declaradas em `pyproject.toml` ou `requirements.txt`

## Tratamento de erros

- Capture exceções específicas, não genéricas — evite bare `except` ou `except Exception`
- Sempre registre erros com `logging.error()` incluindo contexto útil
- Relance exceções quando apropriado para que camadas superiores saibam do erro

**Bom:**
```python
try:
    data = fetch_api_data(url)
except requests.Timeout:
    logging.error(f"Timeout ao buscar {url}")
    raise
except requests.HTTPError as e:
    logging.error(f"Erro HTTP {e.response.status_code}: {url}")
    raise
```

## Testes

- Use `pytest` como framework de testes
- Escreva testes para todas as funções e métodos públicos
- Cada teste deve ter um único objetivo — evite testar múltiplas coisas no mesmo bloco
- Use o decorador `@pytest.fixture` para configuração e limpeza de estado compartilhado
- Nomeie os testes de forma descritiva: `test_<funcao>_<cenario>_<resultado_esperado>`

**Exemplo:**
```python
def test_read_config_with_valid_path_returns_dict():
    """Verifica se read_config retorna dict com arquivo válido."""
    result = read_config('tests/fixtures/config.yaml')
    assert isinstance(result, dict)
    assert 'database' in result
```

## O que evitar

- ❌ Não use variáveis sem type hints quando o tipo puder ser inferido
- ❌ Não capture `except Exception` sem contexto — prefira exceções específicas
- ❌ Não use argumentos mutáveis como valor padrão (ex.: `def f(x=[])`). Use `None` e inicialize dentro
- ❌ Não gere código com dependências externas sem verificar a biblioteca padrão primeiro
- ❌ Não modifique arquivos de configuração (`.env`, `pyproject.toml`, `setup.cfg`) sem solicitação explícita
- ❌ Não deixe código duplicado — extraia para funções ou utilitários

## Por que essas regras?

Essas convenções garantem que:
- **Type hints** previnem bugs e melhoram IDEs
- **Estrutura consistente** facilita onboarding de novos desenvolvedores
- **Testes bem nomeados** documentam comportamento esperado
- **Tratamento de erros explícito** evita problemas silenciosos
