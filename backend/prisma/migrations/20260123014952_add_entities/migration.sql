/*
  Warnings:

  - The primary key for the `Nodo` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `fechaHoraInicioActividad` on the `Nodo` table. All the data in the column will be lost.
  - You are about to drop the column `fechaHoraUltimaAsignacion` on the `Nodo` table. All the data in the column will be lost.
  - Added the required column `actualizadoEn` to the `Nodo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `estado` to the `Nodo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Nodo" DROP CONSTRAINT "Nodo_pkey",
DROP COLUMN "fechaHoraInicioActividad",
DROP COLUMN "fechaHoraUltimaAsignacion",
ADD COLUMN     "actualizadoEn" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "estado" TEXT NOT NULL,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Nodo_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Nodo_id_seq";

-- CreateTable
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "rol" TEXT NOT NULL,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEn" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TokenRefresco" (
    "id" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "revocado" BOOLEAN NOT NULL DEFAULT false,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TokenRefresco_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Animal" (
    "id" TEXT NOT NULL,
    "raza" TEXT,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEn" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Animal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnimalNodo" (
    "id" TEXT NOT NULL,
    "animalId" TEXT NOT NULL,
    "nodoId" TEXT NOT NULL,
    "fechaAsignacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fechaDesasignacion" TIMESTAMP(3),

    CONSTRAINT "AnimalNodo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lectura" (
    "id" TEXT NOT NULL,
    "asignacionId" TEXT NOT NULL,
    "fechaHoraLectura" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "contenido" JSONB NOT NULL,

    CONSTRAINT "Lectura_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE INDEX "TokenRefresco_usuarioId_idx" ON "TokenRefresco"("usuarioId");

-- CreateIndex
CREATE INDEX "AnimalNodo_animalId_idx" ON "AnimalNodo"("animalId");

-- CreateIndex
CREATE INDEX "AnimalNodo_nodoId_idx" ON "AnimalNodo"("nodoId");

-- CreateIndex
CREATE INDEX "Lectura_fechaHoraLectura_idx" ON "Lectura"("fechaHoraLectura");

-- CreateIndex
CREATE UNIQUE INDEX "Lectura_asignacionId_fechaHoraLectura_key" ON "Lectura"("asignacionId", "fechaHoraLectura");

-- AddForeignKey
ALTER TABLE "TokenRefresco" ADD CONSTRAINT "TokenRefresco_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnimalNodo" ADD CONSTRAINT "AnimalNodo_animalId_fkey" FOREIGN KEY ("animalId") REFERENCES "Animal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnimalNodo" ADD CONSTRAINT "AnimalNodo_nodoId_fkey" FOREIGN KEY ("nodoId") REFERENCES "Nodo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lectura" ADD CONSTRAINT "Lectura_asignacionId_fkey" FOREIGN KEY ("asignacionId") REFERENCES "AnimalNodo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
