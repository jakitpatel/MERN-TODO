import React, { useState, useEffect } from "react";
import { request } from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditTodo() {
  const [todo_description, setTodo_description] = useState("");
  const [todo_responsible, setTodo_responsible] = useState("");
  const [todo_priority, setTodo_priority] = useState("");
  const [todo_completed, setTodo_completed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { id: todoId } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    request("/" + encodeURIComponent(todoId), { signal: controller.signal })
      .then(data => {
        if (controller.signal.aborted) return;
        setTodo_description(data.todo_description ?? "");
        setTodo_responsible(data.todo_responsible ?? "");
        setTodo_priority(data.todo_priority ?? "");
        setTodo_completed(Boolean(data.todo_completed));
        setLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Unable to load todo.");
      });
    return () => controller.abort();
  }, [todoId]);

  function onChangeTodoDescription(e) {
    setTodo_description(e.target.value);
  }

  function onChangeTodoResponsible(e) {
    setTodo_responsible(e.target.value);
  }

  function onChangeTodoPriority(e) {
    setTodo_priority(e.target.value);
  }
  function onChangeTodoCompleted(e) {
    setTodo_completed(!todo_completed);
  }
  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await request("/update/" + encodeURIComponent(todoId), { body: { todo_description, todo_responsible, todo_priority, todo_completed } });
      navigate("/");
    } catch {
      setError("Unable to update todo. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return error ? <p role="alert">{error}</p> : <p>Loading todo...</p>;

  return (
    <React.Fragment>
      <div>
        <h3 align="center">Update Todo</h3>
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
          <div className="form-check">
            <input
              className="form-check-input"
              id="completedCheckbox"
              type="checkbox"
              name="completedCheckbox"
              onChange={onChangeTodoCompleted}
              checked={todo_completed}
              value={todo_completed}
            />
            <label className="form-check-label" htmlFor="completedCheckbox">
              Completed
            </label>
          </div>

          <br />

          <div className="form-group">
            <input
              type="submit"
              value="Update Todo" disabled={saving}
              className="btn btn-primary"
            />
          </div>
        </form>
      </div>
    </React.Fragment>
  );
}
