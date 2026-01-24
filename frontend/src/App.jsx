import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home";

function HealthPage() {
  // simple health check button — keep minimal
  const [status, setStatus] = React.useState(null);
  const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

  const check = async () => {
    try {
      const res = await fetch(`${BACKEND}/health`);
      const text = await res.text();
      setStatus(`${res.status} - ${text}`);
    } catch (err) {
      setStatus(err?.message || "Error");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Health</h2>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={check}
      >
        Check backend
      </button>
      <div className="mt-3">{status}</div>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <nav className="p-4 border-b">
        <Link to="/" className="mr-4">
          Home
        </Link>
        <Link to="/health">Health</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/health" element={<HealthPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
