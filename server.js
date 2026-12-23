const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
const Todo = require("./todo.model");

function validateTodo(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const keys = ["todo_description", "todo_responsible", "todo_priority", "todo_completed"];
  if (Object.keys(body).some(key => !keys.includes(key))) return null;
  const { todo_description, todo_responsible, todo_priority, todo_completed } = body;
  if (typeof todo_description !== "string" || !todo_description.trim() || todo_description.length > 500 ||
      typeof todo_responsible !== "string" || todo_responsible.length > 120 ||
      !["", "Low", "Medium", "High"].includes(todo_priority) ||
      typeof todo_completed !== "boolean") return null;
  return { todo_description: todo_description.trim(), todo_responsible: todo_responsible.trim(), todo_priority, todo_completed };
}

function createApp({ model = Todo, origins = ["http://localhost:5173", "http://127.0.0.1:5173"] } = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet());
  // Prevent DNS rebinding against the loopback-only demo.
  app.use((req, res, next) => {
    if (!["localhost", "127.0.0.1", "[::1]", "::1"].includes(req.hostname)) {
      return res.status(403).json({ error: "Host not allowed" });
    }
    next();
  });
  app.use(cors({ origin: (origin, callback) => callback(null, !origin || origins.includes(origin)) }));
  // Reject cross-origin browser mutations, including simple requests.
  app.use((req, res, next) => {
    if (req.get("origin") && !origins.includes(req.get("origin"))) {
      return res.status(403).json({ error: "Origin not allowed" });
    }
    next();
  });
  app.use(express.json({ limit: "16kb", strict: true, inflate: false }));

  const router = express.Router();
  router.param("id", (req, res, next, id) => {
    if (!/^[a-f0-9]{24}$/i.test(id)) return res.status(400).json({ error: "Invalid todo ID" });
    next();
  });
  router.get("/", async (req, res) => res.json(await model.find({})));
  router.get("/:id", async (req, res) => {
    const todo = await model.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json(todo);
  });
  router.post("/add", async (req, res) => {
    const data = validateTodo(req.body);
    if (!data) return res.status(400).json({ error: "Invalid todo data" });
    await model.create(data);
    res.status(200).json({ todo: "todo added successfully" });
  });
  router.post("/update/:id", async (req, res) => {
    const data = validateTodo(req.body);
    if (!data) return res.status(400).json({ error: "Invalid todo data" });
    const todo = await model.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    Object.assign(todo, data);
    await todo.save();
    res.json("Todo updated!");
  });
  app.use("/todos", router);
  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.status === 413) return res.status(413).json({ error: "Request too large" });
    if (err.status === 415) return res.status(415).json({ error: "Unsupported encoding" });
    if (err.status === 400 || err.name === "ValidationError") return res.status(400).json({ error: "Invalid request" });
    console.error("Request failed:", err.name);
    res.status(500).json({ error: "Internal server error" });
  });
  return app;
}

async function start() {
  const host = process.env.HOST || "127.0.0.1";
  if (!["localhost", "127.0.0.1", "::1"].includes(host)) {
    throw new Error("This unauthenticated demo must bind to loopback. Add authentication before exposing it.");
  }
  const origins = (process.env.CORS_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173").split(",").map(s => s.trim()).filter(Boolean);
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/todos", { serverSelectionTimeoutMS: 5000 });
  const server = createApp({ origins }).listen(Number(process.env.PORT || 4000), host, () => console.log("Todo API listening on loopback"));
  server.on("error", async () => { await mongoose.disconnect(); process.exitCode = 1; });
}

if (require.main === module) start().catch(err => {
  console.error("Server startup failed:", err.name);
  process.exitCode = 1;
});
module.exports = { createApp, validateTodo };
