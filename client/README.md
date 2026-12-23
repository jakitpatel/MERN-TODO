# Todo frontend

Use Node.js 24 and npm. Run npm ci, npm start, npm test and npm run build. The development and preview servers proxy /todos to http://127.0.0.1:4000. See the root README for backend and security requirements. The obsolete Create React App and Yarn lockfile have been removed; npm is the sole package manager.
Run the production preview with npm run preview after stopping the dev server. Both use port 5173 to match the default API origin allowlist. The browser-check.mjs script writes test records and is intended for an isolated CI database.
