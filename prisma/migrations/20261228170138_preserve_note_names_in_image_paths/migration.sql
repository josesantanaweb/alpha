BEGIN;

UPDATE "Note"
SET "image" = '/images/notes/' || "normalizedName" || '.png';

COMMIT;
