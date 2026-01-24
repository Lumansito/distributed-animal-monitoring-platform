import React from "react";
import type { Lectura } from "../api/lecturas.api";

type Props = {
  lectura: Lectura;
};

export default function LecturaCard({ lectura }: Props) {
  const fecha = lectura.fechaHoraLectura
    ? new Date(lectura.fechaHoraLectura).toLocaleString()
    : "Sin fecha";

  const contenido = lectura.contenido as any;
  const temperatura = contenido?.temperatura ?? contenido?.temp ?? null;
  const bateria = contenido?.bateria ?? contenido?.battery ?? null;

  return (
    <div className="flex items-center gap-3 px-3 py-2 border-b bg-white hover:bg-gray-50">
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-gray-900 truncate">
            Asignación {lectura.asignacionId ?? "—"}
          </div>
          <div className="text-xs text-gray-500 ml-4">{fecha}</div>
        </div>

        <div className="mt-1 flex items-center gap-3 text-sm text-gray-700">
          {temperatura != null && (
            <div className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">
              Temp: {temperatura}
            </div>
          )}
          {bateria != null && (
            <div className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
              Bat: {bateria}
            </div>
          )}
          {!temperatura && !bateria && (
            <div className="text-xs text-gray-500 truncate">
              {JSON.stringify(contenido ?? {}).slice(0, 80)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
