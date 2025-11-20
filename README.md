# ClarkPad

Local, filesystem-backed note-taking app inspired by Obsidian.

## Requirements

- Node.js 20+ and npm

## Setup

```bash
npm install
cd frontend && npm install
```

Optionally copy `.env.example` to `.env` and adjust `CLARKPAD_VAULT_ROOT` and `CLARKPAD_PORT`.

## Development

From the project root:

```bash
npm run dev
```

- Backend: http://localhost:5175
- Frontend: http://localhost:5173

The frontend dev server proxies `/api` and `/vault` calls to the backend.

## Production build

```bash
npm run build
npm start
```

By default the server will bind to `CLARKPAD_PORT` (or 5175) and serve the built client from `dist/client`.

## Deployment on Linux

- Install Node.js 20+ and npm via your distribution or Node Version Manager.
- Copy this project to the server.
- Set environment variables (`CLARKPAD_VAULT_ROOT`, `CLARKPAD_PORT`) or create a `.env`.
- Run `npm install && cd frontend && npm install`.
- Build and start with:

```bash
npm run build
npm start
```

Reverse proxy (for example nginx or Caddy) can be used in front if you want TLS or a custom hostname.

