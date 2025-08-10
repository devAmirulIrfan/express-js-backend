-- CreateTable
CREATE TABLE "public"."Arena" (
    "id" SERIAL NOT NULL,
    "arenaName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Arena_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ArenaBout" (
    "id" SERIAL NOT NULL,
    "boutNumber" INTEGER NOT NULL,
    "maxBoutNumber" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "arenaId" INTEGER NOT NULL,

    CONSTRAINT "ArenaBout_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."ArenaBout" ADD CONSTRAINT "ArenaBout_arenaId_fkey" FOREIGN KEY ("arenaId") REFERENCES "public"."Arena"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
