import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { request } from "../api";

function Todo(props) {
  return (
    <tr>
      <td className={props.todo.todo_completed ? "completed" : ""}>
        {props.todo.todo_description}
      </td>
      <td className={props.todo.todo_completed ? "completed" : ""}>
        {props.todo.todo_responsible}
      </td>
      <td className={props.todo.todo_completed ? "completed" : ""}>
        {props.todo.todo_priority}
      </td>
      <td>
        <Link to={"/edit/" + props.todo._id}>Edit</Link>
      </td>
    </tr>
  );
}

function TodosList() {
  const [todos, setTodos] = useState([]);

  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    request("/", { signal: controller.signal }).then(data => {
      if (!controller.signal.aborted) setTodos(data);
    }).catch(() => {
      if (!controller.signal.aborted) setError("Unable to load todos.");
    });
    return () => controller.abort();
  }, []);

  function todoList() {
    return todos.map((currentTodo, i) => {
      return <Todo todo={currentTodo} key={currentTodo._id} />;
    });
  }
  return (
    <div>
      <h3>Todos List</h3>
      {error && <p role="alert">{error}</p>}
      <table className="table table-striped" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Description</th>
            <th>Responsible</th>
            <th>Priority</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>{todoList()}</tbody>
      </table>
    </div>
  );
}

export default TodosList;
