# MERN Todo App

A local, unauthenticated single-user demo. Do not expose the API to a network or the internet; authentication, authorization, HTTPS and deployment-level abuse controls are required before shared or production use.

## Development

Use Node.js 24 LTS, npm and a compatible MongoDB server (MongoDB 6–9; use a supported server release). Start MongoDB locally, then:

```sh
npm ci
npm start
```

In another terminal:

```sh
cd client
npm ci
npm start
```

Open http://localhost:5173. Vite forwards same-origin /todos requests to the loopback API on port 4000. The API binds to loopback only. Configure MONGODB_URI, PORT, HOST and CORS_ORIGINS via environment variables; .env.example is documentation for node --env-file=.env server.js. If changing the backend port, also adjust the Vite proxy target. Do not place credentials in client environment variables or commit .env files.

## Checks

```sh
npm audit
npm test
cd client
npm audit
npm test
npm run build
```

Optional real-database integration: set MONGODB_TEST_URI to an isolated test MongoDB server before running the backend tests. The test creates and drops a randomly named test database. The remaining backend tests exercise real HTTP routes using an in-memory model double.

The client build is written to client/dist. A static deployment needs SPA history fallback and a same-origin /todos reverse proxy; do not deploy this unauthenticated demo publicly. See SECURITY-AUDIT.md for the review and outstanding risks.
