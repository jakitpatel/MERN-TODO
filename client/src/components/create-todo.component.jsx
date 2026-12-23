import React, { useState } from "react";
import { request } from "../api";

export default function CreateTodo() {
  const [todo_description, setTodo_description] = useState("");
  const [todo_responsible, setTodo_responsible] = useState("");
  const [todo_priority, setTodo_priority] = useState("");
  const [todo_completed, setTodo_completed] = useState(false);

  function onChangeTodoDescription(e) {
    setTodo_description(e.target.value);
  }

  function onChangeTodoResponsible(e) {
    setTodo_responsible(e.target.value);
  }

  function onChangeTodoPriority(e) {
    setTodo_priority(e.target.value);
  }

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();

    setError("");
    setSaving(true);
    try {
      await request("/add", { body: { todo_description, todo_responsible, todo_priority, todo_completed } });
      setTodo_description("");
      setTodo_responsible("");
      setTodo_priority("");
      setTodo_completed(false);
    } catch {
      setError("Unable to create todo. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ marginTop: 10 }}>
      <h3>Create New Todo</h3>
      {error && <p role="alert">{error}</p>}
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="description">Description: </label>
          <input
            type="text"
            className="form-control"
            id="description" required maxLength={500}
            value={todo_description}
            onChange={onChangeTodoDescription}
          />
        </div>
        <div className="form-group">
          <label htmlFor="responsible">Responsible: </label>
          <input
            type="text"
            className="form-control"
            id="responsible" maxLength={120}
            value={todo_responsible}
            onChange={onChangeTodoResponsible}
          />
        </div>
        <div className="form-group">
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="priorityOptions"
              id="priorityLow"
              value="Low"
              checked={todo_priority === "Low"}
              onChange={onChangeTodoPriority}
            />
            <label className="form-check-label">Low</label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="priorityOptions"
              id="priorityMedium"
              value="Medium"
              checked={todo_priority === "Medium"}
              onChange={onChangeTodoPriority}
            />
            <label className="form-check-label">Medium</label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="priorityOptions"
              id="priorityHigh"
              value="High"
              checked={todo_priority === "High"}
              onChange={onChangeTodoPriority}
            />
            <label className="form-check-label">High</label>
          </div>
        </div>

        <div className="form-group">
          <input
            type="submit"
            value="Create Todo" disabled={saving}
            className="btn btn-primary"
          />
        </div>
      </form>
    </div>
  );
}
