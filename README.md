# 01-support-chat-library

Chat de soporte con React Router como librería y TanStack Query.

## Stack

- React 19.0.0
- Vite 6.1.0
- TypeScript 5.7.2
- Tailwind CSS 4.1.14
- TanStack Query 5.90.2
- React Router 7.9.4

## Arquitectura

- Modo declarativo/librería; layouts lazy; datos falsos con latencia simulada.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/AppRouter.tsx` | Rutas y control de sesión |
| `src/auth/` | Login, registro, PrivateRoute |
| `src/chat/` | Layout, páginas, contactos |
| `src/fake/` | Datos simulados |
| `src/components/ui/` | shadcn |

## Puesta en marcha

```bash
npm install
npm run dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `npm run dev` | `vite` |
| `npm run build` | `tsc -b && vite build` |
| `npm run lint` | `eslint .` |
| `npm run preview` | `vite preview` |
