# GitHub Copilot Instructions

## Repository purpose

This is a hands-on lab series teaching GitHub Copilot to beginners, in Portuguese (pt-BR), following the official Microsoft learning path. Labs cover VS Code usage, Copilot Chat, Inline Chat, agents, custom instructions, skills, and Copilot CLI.

## Language and tone

- All lab content (README files, instructions, tips) must be written in **Portuguese (pt-BR)**
- Keep instructions simple and beginner-friendly — assume zero prior Copilot experience
- Examples must be language-agnostic unless the lab explicitly targets a specific technology

## Repository structure

```
labs/lab-NN-slug/
  README.md       # Full lab instructions (the deliverable)
  assets/         # Screenshots and GIFs referenced in README.md
  starter/        # Optional starter code for the participant
templates/lab-template/README.md   # Canonical structure for new labs
docs/assets/                       # Shared images used across labs
```

Labs are numbered sequentially (`lab-01`, `lab-02`, …). The slug describes the topic (e.g., `lab-01-installation`).

## Lab README structure

Every lab README must follow this exact section order:

1. `## 🎯 Objetivo` — 1–2 sentence goal
2. `## ✅ Pré-requisitos` — checklist items with `- [ ]`
3. `## 🛠️ Passo a passo` — numbered steps with `### Passo N — Title` headings
4. `## 💡 Dicas` — inline tips (also use `> 💡 **Dica:**` callouts inside steps)
5. `## ✔️ Resultado esperado` — bullet list of what the participant should have/see
6. `## 🔗 Recursos` — links to official docs only

Do not add sections outside this structure.

## Adding a new lab

```bash
cp -r templates/lab-template labs/lab-NN-slug
```

After writing the lab, update the table in the root `README.md`.

## Key conventions

- **Do not use emojis** anywhere in lab content — not in headings, section titles, tips, bullet points, or any other text
- Each lab must be **self-contained** — a participant completes it without reading other labs (only explicit prereqs are allowed)
- Keyboard shortcuts always show both platforms: `Ctrl+X` / `Cmd+X` (Windows+Linux / macOS)
- OS-specific instructions use emoji headers: `#### 🪟 Windows`, `#### 🍎 macOS`, `#### 🐧 Linux`
- Verification steps use `code --list-extensions | grep -i copilot` as the canonical check
- Links point to official sources only: `docs.github.com`, `code.visualstudio.com`, `learn.microsoft.com`
- No framework or language-specific starter code unless the lab explicitly requires it
