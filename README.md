# eshop.frontend-react

The eShop demo frontend built with React 19 and Vite.
It talks to [eshop.backend-nodejs](https://github.com/ianSuCode/eshop.backend-nodejs) (or the .NET version, [eshop.backend-netcore](https://github.com/ianSuCode/eshop.backend-netcore)).
The same app written in Vue 3 is [eshop.frontend-vue3](https://github.com/ianSuCode/eshop.frontend-vue3).

![](https://iansucode.github.io/assets/eshop/eshop-react.png)

## Features

- **Sign-up with approval**: new members wait for an admin to activate them.
- **Bearer authentication**: the token is kept in `localStorage`, the session is restored after a reload, and an expired token sends you back to the home page.
- **Shopping cart**: add items, change counts, tick items and see the total, then check out.
- **Batch ordering**: order several ticked items at once.
- **Account page**: your profile and your orders.
- **Admin dashboard** (users with the `Admin` role): activate or delete users, change order state, delete orders.

Built with React Router 7 and React Context + `useReducer` for auth and cart state.

## Run it

The easiest way is the Docker Compose file in [eshop.backend-nodejs](https://github.com/ianSuCode/eshop.backend-nodejs#quick-start-everything-in-docker), which starts the database, the API and this app together at http://localhost:5173.

To run only this app (Node.js 20.19+), with the API already running on port 8000:

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:8000
npm run dev
```

Sign in as **iansucode@mail.com** / **0000** (admin, from the backend's seed data).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run build` | Production build in `dist/` |
| `npm run lint` | ESLint |

The `Dockerfile` builds the app and serves it with nginx; pass the API address as a build argument: `docker build --build-arg VITE_API_URL=http://localhost:8000 .`

## Project structure

```
src/
  App.jsx        Layout, navigation and routes
  context/       Auth and cart providers
  hooks/         useAuth, useCart
  routes/        ProtectedRoute, AdminRoute
  helpers/       fetch wrapper that adds the bearer token
  views/         Pages (product list, cart, account, admin, ...)
```
