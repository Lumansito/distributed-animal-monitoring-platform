import React from "react";
import type { Lectura } from "../api/lecturas.api";

type Props = {
  lectura: Lectura;
};

export default function LecturaCard({ lectura }: Props) {
  const fecha = lectura.fechaHoraLectura
    ? new Date(lectura.fechaHoraLectura).toLocaleString()
    : "Sin fecha";
  return (
    <div className="p-3 border rounded bg-white shadow-sm">
      <div className="flex justify-between items-start">
        <div className="text-sm text-gray-600">{fecha}</div>
        <div className="text-xs text-gray-500">
          asignacion: {lectura.asignacionId ?? "—"}
        </div>
      </div>
      <div className="mt-2 text-sm">
        <pre className="whitespace-pre-wrap">
          {JSON.stringify(lectura.contenido ?? lectura, null, 2)}
        </pre>
      </div>
    </div>
  );
}
