-- CreateTable
CREATE TABLE "PerfumeNote" (
    "perfumeId" TEXT NOT NULL,
    "noteId" TEXT NOT NULL,
    "stage" "NoteStage" NOT NULL,

    CONSTRAINT "PerfumeNote_pkey" PRIMARY KEY ("perfumeId", "noteId")
);

-- Preserve existing perfume and note assignments
INSERT INTO "PerfumeNote" ("perfumeId", "noteId", "stage")
SELECT "perfumeId", "id", "stage"
FROM "Note"
ON CONFLICT ("perfumeId", "noteId") DO NOTHING;

-- Remove the old one-to-many relationship
ALTER TABLE "Note" DROP COLUMN "perfumeId";
ALTER TABLE "Note" DROP COLUMN "stage";

-- AddForeignKey
ALTER TABLE "PerfumeNote" ADD CONSTRAINT "PerfumeNote_perfumeId_fkey" FOREIGN KEY ("perfumeId") REFERENCES "Perfume"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PerfumeNote" ADD CONSTRAINT "PerfumeNote_noteId_fkey" FOREIGN KEY ("noteId") REFERENCES "Note"("id") ON DELETE CASCADE ON UPDATE CASCADE;
