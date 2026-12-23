export async function request(path, { body, signal } = {}) {
  const response = await fetch("/todos" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? {} : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
    redirect: "error"
  });
  if (!response.ok) throw new Error("Request failed (" + response.status + ")");
  return response.json();
}
