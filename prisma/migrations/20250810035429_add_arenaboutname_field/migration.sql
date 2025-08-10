/*
  Warnings:

  - You are about to drop the column `arenaName` on the `ArenaBout` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."ArenaBout" DROP COLUMN "arenaName",
ADD COLUMN     "arenaBoutName" TEXT NOT NULL DEFAULT 'Unnamed Bout';
