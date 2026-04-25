---
name: 'Frontend Conventions'
description: 'Convenções React/TypeScript'
applyTo: 'src/**/*.{ts,tsx}'
---

# Convenções Frontend

## Linguagem e Framework

Sempre use TypeScript para novos componentes. Evite `any` e defina tipos precisos.

### Bom:
```typescript
interface UserProps {
  userId: number;
  isActive: boolean;
  onUpdate?: (user: User) => void;
}

export function UserCard({ userId, isActive, onUpdate }: UserProps) {
  return <div>{userId}</div>;
}
```

### Ruim:
```typescript
export function UserCard(props: any) {
  return <div>{props.userId}</div>;
}
```

## Estrutura de Componentes

Use componentes funcionais com hooks. Sempre coloque imports, componente, exports nessa ordem.

### Bom:
```typescript
import { useState, useEffect } from 'react';
import { Card } from './Card';

export function Dashboard() {
  const [data, setData] = useState<Data[]>([]);
  
  useEffect(() => {
    fetchData().then(setData);
  }, []);
  
  return <Card data={data} />;
}
```

### Ruim:
```typescript
import { useEffect, useState } from 'react';
import { Card } from './Card';
import { fetchData } from './api';

const Dashboard = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetchData().then(setData);
  }, []);
  return <Card data={data} />;
};

export default Dashboard;
```

## Hooks Customizados

Crie hooks reutilizáveis para lógica compartilhada. O nome sempre começa com `use`.

### Bom:
```typescript
function useUserData(userId: number) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const controller = new AbortController();
    fetchUser(userId, { signal: controller.signal })
      .then(setUser)
      .finally(() => setLoading(false));
    
    return () => controller.abort();
  }, [userId]);
  
  return { user, loading };
}
```

## Nomenclatura

Use nomes descritivos para variáveis, funções e componentes. Prefixe handlers com `handle`.

### Bom:
```typescript
function handleUserSubmit(user: User) {
  // implementação
}

const [isModalOpen, setIsModalOpen] = useState(false);
const isValidEmail = email.includes('@');
```

### Ruim:
```typescript
function onSubmit(u) {
  // implementação
}

const [modal, setModal] = useState(false);
const valid = email.includes('@');
```

## Gerenciamento de Estado

Evite prop drilling passando props profundamente. Use Context ou library apropriada.

### Bom:
```typescript
const UserContext = createContext<User | null>(null);

export function useUser() {
  const user = useContext(UserContext);
  if (!user) throw new Error("useUser deve estar dentro de UserProvider");
  return user;
}

function NestedComponent() {
  const user = useUser();
  return <div>{user.name}</div>;
}
```

### Ruim:
```typescript
function Parent({ user }) {
  return <Middle user={user} />;
}

function Middle({ user }) {
  return <Deep user={user} />;
}

function Deep({ user }) {
  return <div>{user.name}</div>;
}
```
