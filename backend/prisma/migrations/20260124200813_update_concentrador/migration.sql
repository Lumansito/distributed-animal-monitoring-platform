/*
  Warnings:

  - A unique constraint covering the columns `[apiKey]` on the table `Concentrador` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Concentrador_apiKey_key" ON "Concentrador"("apiKey");
