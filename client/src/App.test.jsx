import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
const todo = { _id: "0123456789abcdef01234567", todo_description: "Buy milk", todo_responsible: "Sam", todo_priority: "High", todo_completed: false };
const json = data => ({ok:true, json: async () => data});
beforeEach(() => {
  window.history.replaceState({}, "", "/");
  vi.stubGlobal("fetch", vi.fn(async (path, opts) => {
    if (opts.method === "POST") return json({todo:"ok"});
    return json(path === "/todos/" ? [todo] : todo);
  }));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
describe("Todo UI", () => {
  it("renders the todo list and opens edit route", async () => {
    render(<App />);
    expect(await screen.findByText("Buy milk")).toBeTruthy();
    await userEvent.click(screen.getByRole("link", {name:"Edit"}));
    expect(await screen.findByDisplayValue("Buy milk")).toBeTruthy();
  });
  it("creates a todo using same-origin API and clears the successful form", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("link", {name:"Create Todo"}));
    await userEvent.type(screen.getByLabelText("Description:"), "New task");
    await userEvent.click(screen.getByRole("button", {name:"Create Todo"}));
    await waitFor(() => expect(fetch).toHaveBeenCalledWith("/todos/add", expect.objectContaining({method:"POST",body:expect.stringContaining("New task")})));
    await waitFor(() => expect(screen.getByLabelText("Description:").value).toBe(""));
  });
  it("updates completion and returns to the list after success", async () => {
    render(<App />);
    await userEvent.click(await screen.findByRole("link", {name:"Edit"}));
    await screen.findByDisplayValue("Buy milk");
    await userEvent.click(screen.getByLabelText("Completed"));
    await userEvent.click(screen.getByRole("button", {name:"Update Todo"}));
    await waitFor(() => expect(fetch).toHaveBeenCalledWith("/todos/update/" + todo._id, expect.objectContaining({body:expect.stringContaining('"todo_completed":true')})));
    expect(await screen.findByRole("heading", {name:"Todos List"})).toBeTruthy();
  });
  it("preserves input and shows an error after a failed create", async () => {
    fetch.mockImplementation(async (path, opts) => opts.method === "POST" ? {ok:false,status:500} : json([todo]));
    render(<App />);
    await userEvent.click(screen.getByRole("link", {name:"Create Todo"}));
    await userEvent.type(screen.getByLabelText("Description:"), "Retry me");
    await userEvent.click(screen.getByRole("button", {name:"Create Todo"}));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.getByLabelText("Description:").value).toBe("Retry me");
  });
});
