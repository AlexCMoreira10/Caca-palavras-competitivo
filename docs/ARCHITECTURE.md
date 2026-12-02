# Arquitetura

O projeto é um monorepositório npm com três workspaces:

- `@party-games/server` (`apps/server`): Express e Socket.IO em Node.js/TypeScript.
- `@party-games/web` (`apps/web`): React/TypeScript e Vite; o dev server usa a porta
  `5173` e encaminha `/api` ao backend.
- `@party-games/shared` (`packages/shared`): contratos e constantes compartilhados.

`src/app.ts` configura o Express e pode ser testado sem iniciar um listener. `src/server.ts`
cria o servidor HTTP e gerencia o encerramento por SIGINT/SIGTERM. As dependências
Socket.IO estão preparadas, mas ainda não há conexões ou handlers. `src/config/` valida
as variáveis de ambiente.

O pacote compartilhado exporta os artefatos compilados de `dist/`. Os scripts raiz
compilam `shared` antes das aplicações, garantindo a resolução do contrato nos testes,
no desenvolvimento e na saída de produção. O primeiro servidor expõe somente
`GET /api/health`; ainda não há eventos, salas ou conexões multiplayer implementadas.
