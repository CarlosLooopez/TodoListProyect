import React, { useState, useEffect } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [hoveredId, setHoveredId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Cambia este nombre por el que quieras usar
  const username = "mi_usuario_demo";
  const API_BASE = "https://playground.4geeks.com/todo";

  // Cargar todos al iniciar el componente
  useEffect(() => {
    loadTodos();
  }, []);

  // Función para cargar todos del servidor
  const loadTodos = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE}/users/${username}`);

      if (!response.ok) {
        // Si el usuario no existe, lo creamos
        if (response.status === 404) {
          await createUser();
          return;
        }
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setTodos(data.todos || []);
    } catch (err) {
      setError(`Error al cargar tareas: ${err.message}`);
      console.error("Error loading todos:", err);
    } finally {
      setLoading(false);
    }
  };

  // Crear usuario si no existe
  const createUser = async () => {
    try {
      const response = await fetch(`${API_BASE}/users/${username}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Error creating user: ${response.statusText}`);
      }

      // Después de crear el usuario, cargar las tareas (que estarán vacías)
      setTodos([]);
    } catch (err) {
      setError(`Error al crear usuario: ${err.message}`);
      console.error("Error creating user:", err);
    }
  };

  // Agregar nueva tarea
  const addTodo = async (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_BASE}/todos/${username}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            label: inputValue.trim(),
            is_done: false,
          }),
        });

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const newTodo = await response.json();
        setTodos([...todos, newTodo]);
        setInputValue("");
      } catch (err) {
        setError(`Error al agregar tarea: ${err.message}`);
        console.error("Error adding todo:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  // Eliminar tarea
  const deleteTodo = async (todoId) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/todos/${todoId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      setTodos(todos.filter((todo) => todo.id !== todoId));
    } catch (err) {
      setError(`Error al eliminar tarea: ${err.message}`);
      console.error("Error deleting todo:", err);
    } finally {
      setLoading(false);
    }
  };

  // Marcar tarea como completada/pendiente
  const toggleTodo = async (todoId, currentStatus) => {
    setLoading(true);
    setError("");

    try {
      const todoToUpdate = todos.find((todo) => todo.id === todoId);

      const response = await fetch(`${API_BASE}/todos/${todoId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          label: todoToUpdate.label,
          is_done: !currentStatus,
        }),
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const updatedTodo = await response.json();
      setTodos(todos.map((todo) => (todo.id === todoId ? updatedTodo : todo)));
    } catch (err) {
      setError(`Error al actualizar tarea: ${err.message}`);
      console.error("Error updating todo:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          margin: "40px auto",
          backgroundColor: "white",
          borderRadius: "4px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px",
            textAlign: "center",
            borderBottom: "1px solid #eee",
          }}
        >
          <h1
            style={{
              margin: "0",
              fontSize: "24px",
              fontWeight: "normal",
              color: "#333",
            }}
          >
            Lista de Tareas
          </h1>
          <p style={{ margin: "5px 0 0 0", fontSize: "12px", color: "#666" }}>
            Usuario: {username}
          </p>
        </div>

        {/* Mostrar errores */}
        {error && (
          <div
            style={{
              padding: "10px 20px",
              backgroundColor: "#fee",
              color: "#c33",
              fontSize: "14px",
              borderBottom: "1px solid #eee",
            }}
          >
            {error}
            <button
              onClick={() => setError("")}
              style={{
                float: "right",
                background: "none",
                border: "none",
                color: "#c33",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>
        )}

        {/* Input */}
        <div style={{ padding: "0" }}>
          <input
            type="text"
            placeholder="¿Qué necesitas hacer?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={addTodo}
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "none",
              fontSize: "16px",
              outline: "none",
              boxSizing: "border-box",
              borderBottom: todos.length > 0 ? "1px solid #eee" : "none",
              backgroundColor: loading ? "#f9f9f9" : "white",
            }}
          />
        </div>

        {/* Indicador de carga */}
        {loading && (
          <div
            style={{
              padding: "10px 20px",
              textAlign: "center",
              color: "#666",
              fontSize: "14px",
              borderBottom: todos.length > 0 ? "1px solid #eee" : "none",
            }}
          >
            Cargando...
          </div>
        )}

        {/* Lista de tareas o mensaje vacío */}
        {todos.length === 0 && !loading ? (
          <div
            style={{
              padding: "30px 20px",
              textAlign: "center",
              color: "#999",
              fontSize: "16px",
            }}
          >
            No hay tareas, añade una nueva tarea
          </div>
        ) : (
          <ul
            style={{
              listStyle: "none",
              padding: "0",
              margin: "0",
            }}
          >
            {todos.map((todo) => (
              <li
                key={todo.id}
                style={{
                  padding: "16px 20px",
                  borderBottom: "1px solid #eee",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: hoveredId === todo.id ? "#f9f9f9" : "white",
                }}
                onMouseEnter={() => setHoveredId(todo.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
                  {/* Checkbox para marcar como completado */}
                  <input
                    type="checkbox"
                    checked={todo.is_done || false}
                    onChange={() => toggleTodo(todo.id, todo.is_done)}
                    disabled={loading}
                    style={{
                      marginRight: "12px",
                      cursor: loading ? "not-allowed" : "pointer",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "16px",
                      color: todo.is_done ? "#999" : "#333",
                      textDecoration: todo.is_done ? "line-through" : "none",
                    }}
                  >
                    {todo.label || todo.text}
                  </span>
                </div>

                {/* Botón eliminar solo visible en hover */}
                {hoveredId === todo.id && (
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    disabled={loading}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#cc9a9a",
                      fontSize: "20px",
                      cursor: loading ? "not-allowed" : "pointer",
                      padding: "4px",
                    }}
                  >
                    ✕
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Footer con contador */}
        {todos.length > 0 && (
          <div
            style={{
              padding: "12px 20px",
              fontSize: "14px",
              color: "#777",
              borderTop: "1px solid #eee",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>
              {todos.filter((todo) => !todo.is_done).length} pendiente
              {todos.filter((todo) => !todo.is_done).length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={loadTodos}
              disabled={loading}
              style={{
                background: "none",
                border: "1px solid #ddd",
                padding: "2px 8px",
                fontSize: "12px",
                cursor: loading ? "not-allowed" : "pointer",
                borderRadius: "3px",
              }}
            >
              Actualizar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
