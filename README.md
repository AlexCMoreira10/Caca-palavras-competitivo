# Party Games

Plataforma web independente de jogos multiplayer em tempo real. O primeiro jogo
planejado é um caça-palavras competitivo. Esta etapa configura apenas o ambiente,
o Health Check e a página temporária de conectividade; não implementa mecânicas do jogo.

## Requisitos

- Node.js 24 LTS
- npm 11 ou superior
- Git

## Instalação e comandos

```bash
npm install
npm run dev
npm run build
npm run start
npm run test
npm run lint
npm run typecheck
npm run format
npm run format:check
```

`npm run dev` compila primeiro o workspace compartilhado e inicia backend e frontend
simultaneamente. O frontend fica na porta `5173`; o servidor usa a porta `3000` por
padrão. O Vite encaminha `/api` para o backend.

- `npm run build`: compila shared, server e web na ordem de dependência.
- `npm run start`: inicia o backend já compilado; execute `npm run build` antes.
- `npm run test`: executa os testes HTTP do Express com Vitest e Supertest.
- `npm run lint`: verifica o código com ESLint.
- `npm run typecheck`: verifica tipos TypeScript em todos os workspaces.
- `npm run format`: aplica a formatação Prettier.
- `npm run format:check`: verifica formatação sem alterar arquivos.

Copie `.env.example` para `.env` para personalizar `PORT` e
`VITE_API_PROXY_TARGET`. O endpoint `GET /api/health` responde com o contrato
compartilhado do serviço.

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Regras do jogo](docs/GAME_RULES.md)
- [Roadmap](docs/ROADMAP.md)
