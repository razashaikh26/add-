import { useState } from "react";
import { api } from "./api";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAdd = async () => {
    setError("");
    setResult(null);
    try {
      const { data } = await api.post("/add", {
        num1: parseFloat(num1),
        num2: parseFloat(num2)
      });
      setResult(data.result);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Request failed. Is the API running?"
      );
    }
  };

  return (
    <div className="card">
      <h2>Addition Service</h2>

      <input
        type="number"
        placeholder="First number"
        value={num1}
        onChange={e => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Second number"
        value={num2}
        onChange={e => setNum2(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      {result !== null && <p>Result: {result}</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </div>
  );
}

export default App;
