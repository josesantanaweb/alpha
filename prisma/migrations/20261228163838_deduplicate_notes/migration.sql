BEGIN;

ALTER TABLE "Note" ADD COLUMN "normalizedName" TEXT;

UPDATE "Note"
SET "normalizedName" = LOWER(TRIM(REGEXP_REPLACE("name", '\s+', ' ', 'g')));

CREATE TEMPORARY TABLE "NoteMerge" ON COMMIT DROP AS
SELECT
  n."id" AS "duplicateId",
  FIRST_VALUE(n."id") OVER (
    PARTITION BY n."normalizedName"
    ORDER BY
      (SELECT COUNT(*) FROM "PerfumeNote" AS pn WHERE pn."noteId" = n."id") DESC,
      CASE
        WHEN n."image" LIKE '/images/%' THEN 0
        WHEN n."image" IS NOT NULL THEN 1
        ELSE 2
      END,
      n."id"
  ) AS "canonicalId"
FROM "Note" AS n;

INSERT INTO "PerfumeNote" ("perfumeId", "noteId", "stage")
SELECT pn."perfumeId", merge."canonicalId", pn."stage"
FROM "PerfumeNote" AS pn
INNER JOIN "NoteMerge" AS merge ON merge."duplicateId" = pn."noteId"
WHERE merge."duplicateId" <> merge."canonicalId"
ON CONFLICT ("perfumeId", "noteId") DO NOTHING;

DELETE FROM "PerfumeNote" AS pn
USING "NoteMerge" AS merge
WHERE pn."noteId" = merge."duplicateId"
  AND merge."duplicateId" <> merge."canonicalId";

DELETE FROM "Note" AS n
USING "NoteMerge" AS merge
WHERE n."id" = merge."duplicateId"
  AND merge."duplicateId" <> merge."canonicalId";

ALTER TABLE "Note" ALTER COLUMN "normalizedName" SET NOT NULL;

CREATE UNIQUE INDEX "Note_normalizedName_key" ON "Note"("normalizedName");

COMMIT;
