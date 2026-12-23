const { test } = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const mongoose = require("mongoose");
const { createApp } = require("./server");

test("real MongoDB create/read/update", { skip: !process.env.MONGODB_TEST_URI }, async () => {
  const dbName = "mern_todo_test_" + randomUUID().replaceAll("-", "");
  let server;
  try {
    await mongoose.connect(process.env.MONGODB_TEST_URI, {dbName, serverSelectionTimeoutMS: 5000});
    server = createApp().listen(0, "127.0.0.1");
    await new Promise(resolve => server.once("listening", resolve));
    const base = "http://127.0.0.1:" + server.address().port + "/todos";
    const data = {todo_description:"integration", todo_responsible:"test", todo_priority:"Low", todo_completed:false};
    const post = (path, body) => fetch(base + path, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
    assert.equal((await post("/add",data)).status,200);
    const items = await (await fetch(base)).json();
    assert.equal(items.length,1);
    const id = items[0]._id;
    assert.equal((await (await fetch(base + "/" + id)).json()).todo_description,"integration");
    assert.equal((await post("/update/" + id,{...data,todo_completed:true})).status,200);
    assert.equal((await (await fetch(base + "/" + id)).json()).todo_completed,true);
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    if (mongoose.connection.readyState === 1) await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }
});
