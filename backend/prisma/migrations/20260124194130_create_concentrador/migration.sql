/*
  Warnings:

  - Added the required column `concentradorId` to the `Lectura` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Lectura" ADD COLUMN     "concentradorId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Concentrador" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "ubicacion" TEXT NOT NULL,
    "apiKey" TEXT NOT NULL,

    CONSTRAINT "Concentrador_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Lectura" ADD CONSTRAINT "Lectura_concentradorId_fkey" FOREIGN KEY ("concentradorId") REFERENCES "Concentrador"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
