import React, { useEffect, useState } from "react";
import { getAllLecturas, Lectura } from "../api/lecturas.api";
import LecturaCard from "../components/LecturaCard";

export default function Home() {
  const [lecturas, setLecturas] = useState<Lectura[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLecturas = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await getAllLecturas();
      if (Array.isArray(list)) {
        setLecturas(list);
      } else if (list && typeof list === "object") {
        const candidate =
          (list as any).data ?? (list as any).items ?? Object.values(list);
        if (Array.isArray(candidate)) {
          setLecturas(candidate as Lectura[]);
        } else {
          setLecturas([]);
          setError("Respuesta inesperada del backend");
        }
      } else {
        setLecturas([]);
      }
    } catch (err: any) {
      setError(err?.message || "Error al cargar lecturas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadLecturas();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Lecturas</h2>
      {loading && <div>Cargando lecturas...</div>}
      {error && <div className="text-red-600">{error}</div>}
      <div className="space-y-3 mt-4">
        <div className="mb-3">
          <button
            className="bg-gray-200 px-3 py-1 rounded"
            onClick={() => void loadLecturas()}
            disabled={loading}
          >
            Recargar
          </button>
        </div>

        {(!Array.isArray(lecturas) || lecturas.length === 0) && !loading && (
          <div className="text-gray-500">No existen lecturas</div>
        )}

        {Array.isArray(lecturas) &&
          lecturas.map((l) => (
            <LecturaCard
              key={l.id ?? `${l.fechaHoraLectura}-${Math.random()}`}
              lectura={l}
            />
          ))}
      </div>
    </div>
  );
}
