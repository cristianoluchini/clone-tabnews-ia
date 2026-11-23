# AGENTS.md

## Stack

- Next.js (App Router, Turbopack), React, JavaScript (sem TypeScript).
- Dependências com versões exatas (`npm install --save-exact`). Node >= 20.9.

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: servidor de desenvolvimento em http://localhost:3000
- `npm run build` / `npm start`: build e servidor de produção
- `npm run lint`: roda o ESLint (`eslint-config-next/core-web-vitals`, config em `eslint.config.mjs`)
- `npm run format` / `npm run format:check`: formata / verifica a formatação com o Prettier (config padrão)

No GitHub Codespaces, a porta 3000 é encaminhada para
`https://$CODESPACE_NAME-3000.$GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN` (aba **Ports** do VS Code).
Ela é privada por padrão; torne-a pública para compartilhar o link.

## Convenções

- Textos da interface e comentários no código em português (pt-BR).
- Não gere nem complete letras de músicas ou outros textos com direitos autorais; use apenas o que o usuário fornecer.

## Git

- Branch principal: `main`, remoto `origin` (github.com/cristianoluchini/clone-tabnews-ia).
- Mensagens de commit em português.
