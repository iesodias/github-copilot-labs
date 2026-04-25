---
name: 'Backend Conventions'
description: 'Convenções Node.js/Express API'
applyTo: 'api/**/*.ts'
---

# Convenções Backend

## Estrutura de Projeto

Organize o projeto em camadas: routes, controllers, services, models, repositories.

### Bom:
```
api/
  routes/          # Definição de endpoints
  controllers/     # Lógica de requisição
  services/        # Lógica de negócio
  repositories/    # Acesso a dados
  models/          # Tipos e interfaces
  middleware/      # Middleware Express
  errors/          # Classes de erro
```

## Convenções de Nomenclatura

Use nomes descritivos em ingles. Rotas no plural, métodos no infinitivo.

### Bom:
```typescript
// routes/users.ts
router.get('/users', listUsers);
router.post('/users', createUser);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// controllers/userController.ts
async function listUsers(req: Request, res: Response) { }
async function createUser(req: Request, res: Response) { }
```

### Ruim:
```typescript
router.get('/user', listUser);
router.post('/users/create', createNewUser);
router.get('/getuserbyid/:id', getUserById);

function user_list(req, res) { }
```

## Tratamento de Erros

Crie classes de erro customizadas e use middleware de erro global.

### Bom:
```typescript
class NotFoundError extends Error {
  constructor(resource: string) {
    super(`${resource} não encontrado`);
    this.name = 'NotFoundError';
  }
  statusCode = 404;
}

async function getUserById(req: Request, res: Response) {
  const user = await userService.findById(req.params.id);
  if (!user) throw new NotFoundError('User');
  res.json(user);
}

app.use((err: Error, req: Request, res: Response) => {
  const status = (err as any).statusCode || 500;
  res.status(status).json({ error: err.message });
});
```

## Acesso a Dados

Use repositórios para abstrair acesso a banco de dados. Valide antes de salvar.

### Bom:
```typescript
interface IUserRepository {
  findById(id: string): Promise<User | null>;
  create(data: CreateUserDTO): Promise<User>;
}

class UserService {
  constructor(private repo: IUserRepository) {}
  
  async createUser(email: string, password: string) {
    if (!this.isValidEmail(email)) {
      throw new ValidationError('Email inválido');
    }
    return this.repo.create({ email, password });
  }
}
```

### Ruim:
```typescript
async function createUser(email, password) {
  const result = await db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, password]
  );
  return result;
}
```

## Design de API

Use verbos HTTP corretos, códigos de status apropriados, e versionamento de API.

### Bom:
```typescript
// GET - Recuperar
router.get('/v1/users/:id', getUserById);

// POST - Criar (201 Created)
router.post('/v1/users', async (req, res) => {
  const user = await userService.create(req.body);
  res.status(201).json(user);
});

// PUT - Substituir
router.put('/v1/users/:id', updateUser);

// PATCH - Atualizar parcial
router.patch('/v1/users/:id', partialUpdateUser);

// DELETE - Remover (204 No Content)
router.delete('/v1/users/:id', async (req, res) => {
  await userService.delete(req.params.id);
  res.status(204).send();
});
```

### Ruim:
```typescript
router.get('/getuser/:id', getUserById);
router.get('/users/create', createUser); // GET para criar
router.post('/deleteuser/:id', deleteUser); // POST para deletar
```
