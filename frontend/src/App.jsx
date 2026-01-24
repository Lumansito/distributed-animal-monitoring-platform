import React, { useState } from "react";
import axios from "axios";

const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchHealth = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BACKEND}/health`);
      setData(res.data);
    } catch (err) {
      setData({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Frontend — Vite + React + Tailwind
      </h1>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={fetchHealth}
        disabled={loading}
      >
        {loading ? "Cargando..." : "Comprobar backend"}
      </button>
      <pre className="mt-4 bg-gray-100 p-4 rounded">
        {data ? JSON.stringify(data, null, 2) : "Sin datos"}
      </pre>
    </div>
  );
}
