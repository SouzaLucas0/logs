# logs

Serviço que recebe parâmetros pela URL e os exibe nos logs do Render.

## Formato da URL

```
https://SEU-SERVICO.onrender.com/{token}/{tenantId}/{protocol}/{ticketId}
```

Exemplo:

```
https://SEU-SERVICO.onrender.com/abc123xyz789/42/PRO-2026-001/887
```

Cada acesso gera um bloco no log com a data, a URL completa, o IP e os quatro parâmetros.

## Token mascarado

Por segurança, o token aparece parcialmente nos logs (ex.: `abc1****z789`).
Para mostrar o valor completo, adicione a variável de ambiente `SHOW_TOKEN=true` no Render.

## Rodar localmente

```bash
npm install
npm start
```

Depois acesse `http://localhost:3000/abc123/42/PRO-1/887`.

## Deploy no Render

1. Crie um **Web Service** conectado a este repositório.
2. Build command: `npm install`
3. Start command: `npm start`
4. O Render define a variável `PORT` automaticamente.
