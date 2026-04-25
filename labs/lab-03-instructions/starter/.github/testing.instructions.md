---
name: 'Testing Conventions'
description: 'Padrões de testes com Jest/Vitest'
applyTo: '**/*.test.ts,**/*.spec.ts,**/__tests__/**'
---

# Convenções de Testes

## Estrutura de Testes

Use o padrão AAA (Arrange, Act, Assert) e agrupe testes relacionados com `describe`.

### Bom:
```typescript
import { calculateDiscount } from './pricing';

describe('calculateDiscount', () => {
  it('deve aplicar desconto corretamente para valores válidos', () => {
    // Arrange
    const price = 100;
    const percentage = 10;
    
    // Act
    const result = calculateDiscount(price, percentage);
    
    // Assert
    expect(result).toBe(90);
  });
  
  it('deve lançar erro para percentagem inválida', () => {
    expect(() => calculateDiscount(100, 150))
      .toThrow('Percentagem deve estar entre 0 e 100');
  });
});
```

### Ruim:
```typescript
it('test', () => {
  const r = calculateDiscount(100, 10);
  expect(r).toBe(90);
  const r2 = calculateDiscount(100, 150);
  expect(() => r2).toThrow();
});
```

## Nomenclatura de Testes

O nome do teste (`it`) deve descrever exatamente o comportamento esperado.

### Bom:
```typescript
describe('UserService', () => {
  describe('createUser', () => {
    it('deve criar um novo usuário com dados válidos', () => {});
    it('deve lançar ValidationError quando email é inválido', () => {});
    it('deve lançar ConflictError quando email já existe', () => {});
    it('deve hash a senha antes de salvar', () => {});
  });
});
```

### Ruim:
```typescript
describe('UserService', () => {
  it('works', () => {});
  it('test create', () => {});
  it('error', () => {});
  it('hash', () => {});
});
```

## Mocking

Mock apenas dependências externas. Teste a função real quando possível.

### Bom:
```typescript
describe('UserRepository', () => {
  it('deve recuperar usuário do banco de dados', async () => {
    const mockDb = {
      query: jest.fn()
        .mockResolvedValue([{ id: 1, name: 'João' }])
    };
    
    const repo = new UserRepository(mockDb);
    const user = await repo.findById(1);
    
    expect(user.name).toBe('João');
    expect(mockDb.query).toHaveBeenCalledWith(
      'SELECT * FROM users WHERE id = ?',
      [1]
    );
  });
});
```

### Ruim:
```typescript
it('test', () => {
  const mock = jest.fn().mockReturnValue({ id: 1 });
  expect(mock()).toEqual({ id: 1 });
  // Testa apenas o mock, não a lógica real
});
```

## Tratamento Assíncrono

Use `async/await` ou `resolves`/`rejects` para testes assincronos.

### Bom:
```typescript
describe('API', () => {
  it('deve buscar dados da API', async () => {
    const data = await fetchUserData(1);
    expect(data).toHaveProperty('id', 1);
  });
  
  it('deve rejeitar requisição inválida', async () => {
    await expect(fetchUserData(-1))
      .rejects
      .toThrow('ID inválido');
  });
});
```

### Ruim:
```typescript
it('test', (done) => {
  fetchUserData(1).then(data => {
    expect(data).toEqual(...);
    done();
  });
});
```

## Afirmações Claras

Use matchers específicos. Evite apenas verificar se o valor é truthy.

### Bom:
```typescript
expect(result).toBe(5);
expect(result).toEqual({ id: 1, name: 'João' });
expect(array).toContain('item');
expect(array).toHaveLength(3);
expect(spy).toHaveBeenCalledWith(arg1, arg2);
expect(() => fn()).toThrow(SpecificError);
```

### Ruim:
```typescript
expect(result).toBeTruthy();
expect(result).toEqual(true);
expect(array.length > 0).toBe(true);
expect(spy.mock.calls.length > 0).toBe(true);
```

## Setup e Teardown

Use `beforeEach`/`afterEach` para preparação e limpeza de testes.

### Bom:
```typescript
describe('Database', () => {
  let db: Database;
  
  beforeEach(() => {
    db = new Database(':memory:');
    db.createTables();
  });
  
  afterEach(() => {
    db.close();
  });
  
  it('deve salvar dados', () => {
    db.insert('users', { name: 'João' });
    expect(db.count('users')).toBe(1);
  });
});
```
