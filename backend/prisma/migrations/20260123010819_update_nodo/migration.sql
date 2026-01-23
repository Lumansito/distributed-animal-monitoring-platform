/*
  Warnings:

  - You are about to drop the column `nombre` on the `Nodo` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Nodo_nombre_key";

-- AlterTable
ALTER TABLE "Nodo" DROP COLUMN "nombre";
