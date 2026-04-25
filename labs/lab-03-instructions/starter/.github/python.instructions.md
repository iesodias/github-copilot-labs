---
name: 'Python Conventions'
description: 'Convenções Python (PEP 8)'
applyTo: '**/*.py'
---

# Convenções Python

## Convenções de Nomenclatura

Use `snake_case` para variáveis, funções e módulos. Use `PascalCase` apenas para classes.

### Bom:
```python
def calculate_total_price(items: list[dict]) -> float:
    total = 0.0
    for item in items:
        total += item["price"]
    return total

class OrderProcessor:
    pass
```

### Ruim:
```python
def calculateTotalPrice(items):
    Total = 0.0
    for Item in items:
        Total += Item["price"]
    return Total

class order_processor:
    pass
```

## Type Hints

Sempre use type hints para parâmetros e retorno de funções. Isso melhora legibilidade e permite melhor verificação estática.

### Bom:
```python
from pathlib import Path
from typing import Optional

def read_config(path: Path) -> dict[str, str]:
    if path.exists():
        return {}
    return None

def process_user(user_id: int) -> Optional[dict]:
    user = database.get(user_id)
    return user
```

### Ruim:
```python
def read_config(path):
    if path.exists():
        return {}
    return None

def process_user(user_id):
    user = database.get(user_id)
    return user
```

## Docstrings

Use docstrings no padrão Google ou NumPy para funções públicas.

### Bom:
```python
def calculate_discount(price: float, percentage: int) -> float:
    """Calcula o desconto baseado na porcentagem.
    
    Args:
        price: Preço original em reais.
        percentage: Porcentagem de desconto (0-100).
    
    Returns:
        O valor final com desconto aplicado.
    
    Raises:
        ValueError: Se percentagem for negativa ou maior que 100.
    """
    if not 0 <= percentage <= 100:
        raise ValueError("Percentagem deve estar entre 0 e 100")
    return price * (1 - percentage / 100)
```

## Tratamento de Erros

Use context managers e logging ao invés de silenciar exceções.

### Bom:
```python
import logging
from contextlib import contextmanager

logger = logging.getLogger(__name__)

try:
    result = api.fetch_data()
except requests.RequestException as e:
    logger.error(f"Erro ao buscar dados: {e}")
    raise
```

### Ruim:
```python
try:
    result = api.fetch_data()
except:
    pass
```

## Estrutura de Código

Prefira `pathlib.Path` ao invés de strings para caminhos. Use context managers.

### Bom:
```python
from pathlib import Path

config_path = Path("config") / "settings.json"
with open(config_path) as f:
    config = json.load(f)
```

### Ruim:
```python
config_path = "config/settings.json"
f = open(config_path)
config = json.load(f)
f.close()
```
