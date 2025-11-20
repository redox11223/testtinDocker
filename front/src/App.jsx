import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState({ message: "", status: "" });

  useEffect(() => {
    const getMessage = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/test"); // ← Puerto 8080
        const data = await response.json();
        setMessage(data);
      } catch (error) {
        console.error("Error fetching message:", error);
        setMessage({
          status: "error",
          message: "No se pudo conectar con el servidor",
        });
      }
    };
    getMessage();
  }, []);

  return (
    <>
      <h2>Test de Conexión</h2>
      <div
        style={{
          padding: "20px",
          margin: "20px",
          border:
            message.status === "error" ? "2px solid red" : "2px solid green",
          borderRadius: "8px",
        }}
      >
        {message.message || "Cargando..."}
      </div>
      {message.timestamp && (
        <small>Timestamp: {new Date(message.timestamp).toLocaleString()}</small>
      )}
    </>
  );
}

export default App;
