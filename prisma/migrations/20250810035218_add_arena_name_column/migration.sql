/*
  Warnings:

  - Added the required column `arenaName` to the `ArenaBout` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."ArenaBout" ADD COLUMN     "arenaName" TEXT NOT NULL;
