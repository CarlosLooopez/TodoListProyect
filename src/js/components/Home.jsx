import React, { useState } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [hoveredId, setHoveredId] = useState(null);

  const addTodo = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      setTodos([...todos, { id: Date.now(), text: inputValue.trim() }]);
      setInputValue("");
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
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
            Lista de tares
          </h1>
        </div>

        {/* Input */}
        <div style={{ padding: "0" }}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={addTodo}
            style={{
              width: "100%",
              padding: "16px 20px",
              border: "none",
              fontSize: "16px",
              outline: "none",
              boxSizing: "border-box",
              borderBottom: todos.length > 0 ? "1px solid #eee" : "none",
            }}
          />
        </div>

        {/* Lista de tareas o mensaje vacío */}
        {todos.length === 0 ? (
          <div
            style={{
              padding: "30px 20px",
              textAlign: "center",
              color: "#999",
              fontSize: "16px",
            }}
          >
            No hay tareas, añadir tareas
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
                <span
                  style={{
                    fontSize: "16px",
                    color: "#333",
                  }}
                >
                  {todo.text}
                </span>

                {/* Botón eliminar solo visible en hover */}
                {hoveredId === todo.id && (
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#cc9a9a",
                      fontSize: "20px",
                      cursor: "pointer",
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
            }}
          >
            {todos.length} item{todos.length !== 1 ? "s" : ""} left
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
