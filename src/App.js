import React, { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedTodo, setSelectedTodo] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:3000/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  const addTodo = () => {
    fetch("http://localhost:3000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodo }),
    })
      .then((res) => res.json())
      .then((data) => setTodos([...todos, data]))
      .catch((err) => setError(err));
  };

  const updateStatus = (id, status) => {
    fetch(`http://localhost:3000/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTodos(todos.map((t) => (t.id === id ? updated : t)));
      })
      .catch((err) => setError(err));
  };

  const filteredTodos = todos.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <h1>Todo List</h1>

      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="New todo"
      />
      <button onClick={addTodo}>Add</button>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search todo"
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error.message}</p>}

      <table border="1" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTodos.map((todo, idx) => (
            <tr key={todo.id}>
              <td>{idx + 1}</td>
              <td>{todo.title}</td>
              <td>{todo.status}</td>
              <td>
                <button onClick={() => updateStatus(todo.id, "done")}>
                  Mark Done
                </button>
                <button onClick={() => setSelectedTodo(todo)}>Detail</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedTodo && (
        <div style={{ marginTop: "20px" }}>
          <h2>Detail Todo</h2>
          <p>Status: {selectedTodo.status}</p>
          <p>Problem: {selectedTodo.problem_desc}</p>
        </div>
      )}
    </div>
  );
}

export default App;
