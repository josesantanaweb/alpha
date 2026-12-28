BEGIN;

UPDATE "Note"
SET "image" = '/images/notes/' || TRIM(
  BOTH '-' FROM REGEXP_REPLACE(
    LOWER(
      TRANSLATE(
        "name",
        'ÁÀÄÂÃáàäâãÉÈËÊéèëêÍÌÏÎíìïîÓÒÖÔÕóòöôõÚÙÜÛúùüûÑñÇç',
        'AAAAAaaaaaEEEEeeeeIIIIiiiiOOOOOoooooUUUUuuuuNnCc'
      )
    ),
    '[^a-z0-9]+',
    '-',
    'g'
  )
) || '.png';

COMMIT;
