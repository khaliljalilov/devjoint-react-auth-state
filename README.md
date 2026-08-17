# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Environment variables

This project uses Vite environment variables. Copy `.env.example` to `.env.local` (local-only, do not commit) and edit the values there. Vite reads variables that start with `VITE_`.

Example `.env.local` values (from `.env.example`):

VITE_API_URL=http://localhost:3001
VITE_APP_NAME=FullFeaturedReactApp
VITE_DEBUG=false

After changing env files, restart the dev server (`npm run dev`). Do not commit secrets or credentials to the repository.
 
