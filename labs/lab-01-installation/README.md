# Lab 01 — Instalação do VS Code e da Extensão GitHub Copilot

## 🎯 Objetivo

Instalar o Visual Studio Code e a extensão GitHub Copilot no seu sistema operacional, autenticar com sua conta GitHub e confirmar que o ambiente está pronto para os próximos labs.

---

## ✅ Pré-requisitos

- [ ] Conta no [GitHub](https://github.com/signup) (gratuita — o plano Copilot Free já está incluído)
- [ ] Acesso à internet
- [ ] Permissões de administrador no seu computador

---

## 🛠️ Passo a passo

### Passo 1 — Instale o Visual Studio Code

Escolha o instalador para o seu sistema operacional:

---

#### 🪟 Windows

1. Acesse [code.visualstudio.com](https://code.visualstudio.com/)
2. Clique em **Download for Windows** — o instalador `.exe` será baixado
3. Execute o instalador e siga as etapas:
   - Aceite o contrato de licença
   - ✅ Marque **"Add to PATH"** (importante para usar `code` no terminal)
   - ✅ Marque **"Add 'Open with Code' action to Windows Explorer"** (opcional, mas útil)
4. Clique em **Finish** e abra o VS Code

> 💡 Alternativa via **winget** (terminal):
> ```powershell
> winget install Microsoft.VisualStudioCode
> ```

---

#### 🍎 macOS

1. Acesse [code.visualstudio.com](https://code.visualstudio.com/)
2. Clique em **Download for Mac** — o arquivo `.zip` será baixado
3. Descompacte o arquivo e arraste o **Visual Studio Code.app** para a pasta **Aplicativos**
4. Abra o VS Code pela pasta Aplicativos ou pelo Spotlight (`Cmd+Space` → "Visual Studio Code")

> 💡 Alternativa via **Homebrew** (terminal):
> ```bash
> brew install --cask visual-studio-code
> ```

**Adicione o comando `code` ao terminal (macOS):**

1. Abra o VS Code
2. Pressione `Cmd+Shift+P` para abrir a **Paleta de Comandos**
3. Digite `Shell Command: Install 'code' command in PATH`
4. Pressione `Enter`

Agora você pode abrir qualquer pasta no VS Code direto do terminal:

```bash
code .
```

---

#### 🐧 Linux

**Ubuntu / Debian (.deb):**

```bash
# Baixar e instalar o pacote .deb
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg
sudo install -D -o root -g root -m 644 packages.microsoft.gpg /etc/apt/keyrings/packages.microsoft.gpg
echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/keyrings/packages.microsoft.gpg] \
  https://packages.microsoft.com/repos/code stable main" | \
  sudo tee /etc/apt/sources.list.d/vscode.list > /dev/null
sudo apt update
sudo apt install code
```

**Fedora / RHEL (.rpm):**

```bash
sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
sudo sh -c 'echo -e "[code]\nname=Visual Studio Code\nbaseurl=https://packages.microsoft.com/yumrepos/vscode\nenabled=1\ngpgcheck=1\ngpgkey=https://packages.microsoft.com/keys/microsoft.asc" > /etc/yum.repos.d/vscode.repo'
sudo dnf install code
```

**Snap (universal):**

```bash
sudo snap install code --classic
```

---

### Passo 2 — Instale a extensão GitHub Copilot

Com o VS Code aberto:

1. Clique no ícone de **Extensions** na barra lateral esquerda  
   (ou use `Ctrl+Shift+X` no Windows/Linux / `Cmd+Shift+X` no macOS)
2. No campo de busca, digite: **GitHub Copilot**
3. Clique em **Install** na extensão oficial publicada por **GitHub**

> A extensão **GitHub Copilot Chat** será instalada automaticamente junto com o Copilot principal.

---

### Passo 3 — Autentique com sua conta GitHub

1. Após a instalação, localize o **ícone do Copilot** na barra de status (canto inferior direito da janela)
2. Passe o mouse sobre ele e clique em **Use AI Features with Copilot for Free...**
3. Selecione **Sign in with GitHub**
4. Uma aba do navegador será aberta — faça login na sua conta e clique em **Authorize Visual Studio Code**
5. Retorne ao VS Code — o ícone do Copilot ficará ativo ✅

> Se a janela do navegador não abrir automaticamente, copie o código exibido no VS Code e acesse [github.com/login/device](https://github.com/login/device) manualmente.

---

### Passo 4 — Conheça o plano Free do Copilot

Ao entrar com uma conta GitHub gratuita, você é inscrito automaticamente no **GitHub Copilot Free**:

| Recurso | Limite mensal |
|---------|--------------|
| Sugestões de código inline | **2.000 requests** |
| Chat com modelos padrão | **Ilimitado** |
| Chat com modelos premium (ex: GPT-4o, Claude) | **50 requests** |

Para uso profissional sem limites, consulte os planos pagos em [github.com/features/copilot](https://github.com/features/copilot#pricing).

---

### Passo 5 — Confirme a instalação

Verifique se o VS Code e a extensão estão corretamente instalados:

1. Abra o terminal integrado do VS Code: `` Ctrl+` `` / `` Cmd+` ``
2. Execute:
   ```bash
   code --version
   ```
   Você verá a versão instalada do VS Code.

3. Verifique a extensão instalada:
   ```bash
   code --list-extensions | grep -i copilot
   ```
   Deve retornar:
   ```
   GitHub.copilot
   GitHub.copilot-chat
   ```

---

## 💡 Dicas

- **Ícone do Copilot na Status Bar:** indica o estado — ativo ✅, carregando ⏳ ou com erro ❌. Clique nele para acessar configurações rápidas
- **Troca de conta:** acesse o menu **Accounts** na barra lateral esquerda (ícone de pessoa) para trocar de conta GitHub conectada ao Copilot
- **Desabilitar temporariamente:** clique no ícone do Copilot → *Disable Completions* para pausar as sugestões sem desinstalar

---

## ✔️ Resultado esperado

Ao final deste lab você deve ter:
- VS Code instalado e funcionando no seu sistema operacional
- Extensões `GitHub.copilot` e `GitHub.copilot-chat` instaladas
- Conta GitHub autenticada no VS Code
- Ícone do Copilot ativo na barra de status

---

## 🔗 Recursos

- [Download do VS Code](https://code.visualstudio.com/)
- [Set up GitHub Copilot in VS Code](https://code.visualstudio.com/docs/copilot/setup)
- [GitHub Copilot — Planos e preços](https://github.com/features/copilot#pricing)
- [Documentação oficial do GitHub Copilot](https://docs.github.com/en/copilot)
