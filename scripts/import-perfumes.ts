import "dotenv/config";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "@prisma/client";
import { PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS } from "../src/constants/perfumes";
import { getNoteImagePath } from "../src/modules/notes/utils/get-note-image-path";
import { normalizeNoteName } from "../src/modules/notes/utils/normalize-note-name";
import {
  ImportPerfumesSchema,
  type ImportPerfumeInput,
} from "../src/modules/perfumes/schema";
import { getPerfumeImagePath } from "../src/modules/perfumes/utils/get-perfume-image-path";
import { downloadPerfumeImage } from "../src/modules/perfumes/utils/download-perfume-image";
import { createPerfumeSlug } from "../src/modules/perfumes/utils/slug";

const USAGE = `Uso:
  pnpm import:perfumes <archivo.json>
  pnpm import:perfumes --dry-run <archivo.json>`;

type ImportResult = "created" | "updated";

async function findOrCreateDesigner(
  tx: Prisma.TransactionClient,
  name: string
) {
  const existing = await tx.designer.findFirst({
    where: { name: { equals: name, mode: "insensitive" } },
  });
  if (existing) return existing;

  return tx.designer.create({
    data: { name, slug: createPerfumeSlug(name) },
  });
}

async function findOrCreateNote(tx: Prisma.TransactionClient, name: string) {
  const normalizedName = normalizeNoteName(name);

  return tx.note.upsert({
    where: { normalizedName },
    update: {},
    create: { name, normalizedName, image: getNoteImagePath(name) },
  });
}

async function findOrCreateAccord(tx: Prisma.TransactionClient, name: string) {
  const existing = await tx.accord.findFirst({
    where: { name: { equals: name, mode: "insensitive" } },
  });
  if (existing) return existing;

  return tx.accord.create({ data: { name } });
}

async function importPerfume(
  tx: Prisma.TransactionClient,
  item: ImportPerfumeInput
): Promise<ImportResult> {
  const designer = await findOrCreateDesigner(tx, item.designerName);
  const existing = await tx.perfume.findUnique({
    where: { slug: item.slug },
    select: { id: true },
  });
  const { designerName, sourceUrl, notes, accords, community, ...perfumeData } =
    item;
  void designerName;
  void sourceUrl;

  const perfume = await tx.perfume.upsert({
    where: { slug: item.slug },
    update: { ...perfumeData, designerId: designer.id },
    create: {
      ...perfumeData,
      image: perfumeData.image || getPerfumeImagePath(perfumeData.name),
      designerId: designer.id,
    },
  });

  if (notes) {
    await tx.perfumeNote.deleteMany({ where: { perfumeId: perfume.id } });

    for (const stage of ["TOP", "HEART", "BASE"] as const) {
      for (const name of notes[stage]) {
        const note = await findOrCreateNote(tx, name);
        await tx.perfumeNote.create({
          data: { perfumeId: perfume.id, noteId: note.id, stage },
        });
      }
    }
  }

  if (accords) {
    await tx.perfumeAccord.deleteMany({ where: { perfumeId: perfume.id } });

    for (const { name, percentage } of accords) {
      const accord = await findOrCreateAccord(tx, name);
      await tx.perfumeAccord.create({
        data: { perfumeId: perfume.id, accordId: accord.id, percentage },
      });
    }
  }

  if (community?.season) {
    await tx.season.upsert({
      where: { perfumeId: perfume.id },
      update: community.season,
      create: { perfumeId: perfume.id, ...community.season },
    });
  }

  if (community?.timeOfDay) {
    await tx.timeOfDay.upsert({
      where: { perfumeId: perfume.id },
      update: community.timeOfDay,
      create: { perfumeId: perfume.id, ...community.timeOfDay },
    });
  }

  if (community?.longevity) {
    await tx.longevity.upsert({
      where: { perfumeId: perfume.id },
      update: community.longevity,
      create: { perfumeId: perfume.id, ...community.longevity },
    });
  }

  if (community?.sillage) {
    await tx.sillage.upsert({
      where: { perfumeId: perfume.id },
      update: community.sillage,
      create: { perfumeId: perfume.id, ...community.sillage },
    });
  }

  if (community?.feeling) {
    await tx.feeling.upsert({
      where: { perfumeId: perfume.id },
      update: community.feeling,
      create: { perfumeId: perfume.id, ...community.feeling },
    });
  }

  return existing ? "updated" : "created";
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    console.log(USAGE);
    return;
  }

  const unknownOption = args.find(
    (arg) => arg.startsWith("-") && arg !== "--dry-run"
  );
  if (unknownOption) throw new Error(`Opción desconocida: ${unknownOption}`);

  const dryRun = args.includes("--dry-run");
  const files = args.filter((arg) => arg !== "--dry-run");
  if (files.length !== 1) throw new Error(USAGE);

  const filePath = resolve(process.cwd(), files[0]);
  let rawData: unknown;
  try {
    rawData = JSON.parse(await readFile(filePath, "utf8"));
  } catch (error) {
    throw new Error(
      `No se pudo leer el JSON: ${
        error instanceof Error ? error.message : "error desconocido"
      }`
    );
  }

  const result = ImportPerfumesSchema.safeParse(rawData);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(`El archivo contiene errores:\n${details}`);
  }

  const perfumes = result.data;
  console.log(`Archivo válido: ${perfumes.length} perfume(s).`);

  if (dryRun) {
    perfumes.forEach((perfume) => console.log(`- ${perfume.name}`));
    console.log("Validación completada. No se realizaron cambios.");
    return;
  }

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL es requerida para importar los perfumes.");
  }

  for (const perfume of perfumes) {
    if (!perfume.image && perfume.sourceUrl) {
      try {
        perfume.image = await downloadPerfumeImage(
          perfume.sourceUrl,
          perfume.slug
        );
        console.log(`Imagen guardada: ${perfume.image}`);
      } catch (error) {
        throw new Error(
          `Error al descargar la imagen de ${perfume.name}: ${
            error instanceof Error ? error.message : "error desconocido"
          }`
        );
      }
    }
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg(process.env.DATABASE_URL),
  });

  try {
    const summary = await prisma.$transaction(
      async (tx) => {
        const summary = { created: 0, updated: 0 };

        for (const perfume of perfumes) {
          try {
            const action = await importPerfume(tx, perfume);
            summary[action] += 1;
            console.log(
              `${action === "created" ? "Creado" : "Actualizado"}: ${perfume.name}`
            );
          } catch (error) {
            throw new Error(
              `Error al importar ${perfume.name}: ${
                error instanceof Error ? error.message : "error desconocido"
              }`
            );
          }
        }

        return summary;
      },
      {
        timeout: PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS,
      }
    );

    console.log(
      `Importación completada: ${summary.created} creado(s), ${summary.updated} actualizado(s).`
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
