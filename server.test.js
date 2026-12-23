const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { createApp } = require("./server");
const Todo = require("./todo.model");
const id = "0123456789abcdef01234567";
const valid = { todo_description: "Buy milk", todo_responsible: "Sam", todo_priority: "High", todo_completed: false };
const rows = [];
let fail = false;
const model = {
  async find() { if (fail) throw new Error("private db error"); return rows; },
  async findById(key) { return rows.find(x => x._id === key) || null; },
  async create(data) {
    const doc = { ...data, _id: id };
    Object.defineProperty(doc, "save", { value: async () => doc });
    rows.push(doc);
    return doc;
  }
};
let server, base;
before(async () => {
  server = createApp({ model }).listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  base = "http://127.0.0.1:" + server.address().port;
});
after(async () => { await new Promise(resolve => server.close(resolve)); });
const post = (path, body, headers = {}) => fetch(base + path, {
  method: "POST", headers: { "content-type": "application/json", ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body)
});
test("create, list, fetch, update, and persist completion through HTTP routes", async () => {
  assert.equal((await post("/todos/add", valid)).status, 200);
  const list = await fetch(base + "/todos");
  assert.equal((await list.json())[0].todo_description, valid.todo_description);
  assert.equal((await (await fetch(base + "/todos/" + id)).json()).todo_priority, "High");
  assert.equal((await post("/todos/update/" + id, { ...valid, todo_completed: true })).status, 200);
  assert.equal((await (await fetch(base + "/todos/" + id)).json()).todo_completed, true);
});
test("invalid and missing IDs return 400 and 404 including missing update", async () => {
  assert.equal((await fetch(base + "/todos/nope")).status, 400);
  assert.equal((await fetch(base + "/todos/" + "a".repeat(24))).status, 404);
  assert.equal((await post("/todos/update/" + "a".repeat(24), valid)).status, 404);
});
test("reject unknown fields, operators, invalid types, wrong priority and empty description", async () => {
  for (const body of [{...valid, _id:id}, {...valid, todo_description: {$ne:null}}, {...valid, todo_completed:"false"}, {...valid, todo_priority:"Other"}, {...valid, todo_description:" "}, JSON.stringify(valid).replace(/}$/, ',"__proto__":{"polluted":true}}')]) {
    assert.equal((await post("/todos/add", body)).status, 400);
  }
});
test("malformed JSON, oversized payload and unsupported compression are rejected", async () => {
  assert.equal((await post("/todos/add", "{")).status, 400);
  assert.equal((await post("/todos/add", {...valid, todo_description: "x".repeat(17000)})).status, 413);
  assert.equal((await post("/todos/add", valid, {"content-encoding":"gzip"})).status, 415);
});
test("CORS rejects foreign origins and returns secure response headers", async () => {
  const denied = await post("/todos/add", valid, {origin:"https://untrusted.example"});
  assert.equal(denied.status, 403);
  assert.equal(denied.headers.get("access-control-allow-origin"), null);
  const allowed = await fetch(base + "/todos", {headers:{origin:"http://localhost:5173"}});
  assert.equal(allowed.headers.get("access-control-allow-origin"), "http://localhost:5173");
  assert.equal(allowed.headers.get("x-powered-by"), null);
  assert.equal(allowed.headers.get("x-content-type-options"), "nosniff");
});
test("rejects untrusted Host header", async () => {
  const http = require("node:http");
  const response = await new Promise((resolve, reject) => {
    http.get(base + "/todos", { headers: { Host: "untrusted.example" } }, resolve).on("error", reject);
  });
  response.resume();
  assert.equal(response.statusCode, 403);
});
test("database failure returns a generic 500 response", async () => {
  fail = true;
  try {
    const response = await fetch(base + "/todos");
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), {error:"Internal server error"});
  } finally { fail = false; }
});
test("Mongoose schema validates data independently", async () => {
  await new Todo(valid).validate();
  await assert.rejects(new Todo({...valid, todo_priority:"invalid"}).validate());
});
