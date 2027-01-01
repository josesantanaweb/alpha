import { Gender, NoteStage, PerfumeType } from "@prisma/client";
import { z } from "zod";
import { createPerfumeSlug } from "./utils/slug";

export const CreatePerfumeSchemaBase = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres").max(50),
  slug: z
    .string()
    .min(3)
    .max(60)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido")
    .optional(),
  designerId: z.string().uuid("ID inválido"),
  type: z.nativeEnum(PerfumeType),
  gender: z.nativeEnum(Gender),
  releaseYear: z.number().int().min(1000).max(9999).optional().nullable(),
  description: z.string().optional().nullable(),
  image: z
    .string()
    .refine(
      (value) => value.startsWith("/") || URL.canParse(value),
      "URL o ruta local inválida"
    )
    .optional()
    .nullable(),
  price: z.number().min(0, "El precio debe ser mayor o igual a 0"),
  discount: z
    .number()
    .int("El descuento debe ser un número entero")
    .min(0, "El descuento debe ser mayor o igual a 0")
    .max(100, "El descuento debe ser menor o igual a 100")
    .default(0),
  stock: z
    .number()
    .int("El stock debe ser un número entero")
    .min(0, "El stock debe ser mayor o igual a 0"),
  remainingMl: z
    .number()
    .int("Los mililitros deben ser un número entero")
    .min(0, "Los mililitros deben ser mayores o iguales a 0")
    .max(100, "Los mililitros deben ser menores o iguales a 100"),
  isPublished: z.boolean().optional(),
  accordIds: z.array(z.string().uuid()).optional().default([]),
  notes: z
    .array(
      z.object({
        noteId: z.string().uuid("ID de nota inválido"),
        stage: z.nativeEnum(NoteStage),
      })
    )
    .optional()
    .default([]),
});

export const CreatePerfumeSchema = CreatePerfumeSchemaBase.transform(
  (data) => ({
    ...data,
    slug: data.slug || createPerfumeSlug(data.name),
  })
);

export const UpdatePerfumeSchema = CreatePerfumeSchemaBase.partial().extend({
  id: z.string().uuid("ID inválido"),
});

export type CreatePerfumeInput = z.infer<typeof CreatePerfumeSchema>;
export type UpdatePerfumeInput = z.infer<typeof UpdatePerfumeSchema>;
export type UpdatePerfumePayload = Omit<UpdatePerfumeInput, "id">;

const ImportNameSchema = z.string().trim().min(1).max(100);
const ImportVoteCountSchema = z.number().int().min(0);

const ImportLongevitySchema = z
  .object({
    veryWeak: ImportVoteCountSchema.optional(),
    weak: ImportVoteCountSchema,
    moderate: ImportVoteCountSchema,
    long: ImportVoteCountSchema,
    veryLong: ImportVoteCountSchema,
  })
  .transform((longevity) => ({
    weak: longevity.weak,
    moderate: longevity.moderate,
    long: longevity.long,
    veryLong: longevity.veryLong,
  }));

const ImportFeelingSchema = z
  .object({
    love: ImportVoteCountSchema,
    like: ImportVoteCountSchema,
    ok: ImportVoteCountSchema.optional(),
    dislike: ImportVoteCountSchema,
    hate: ImportVoteCountSchema,
  })
  .transform((feeling) => ({
    love: feeling.love,
    like: feeling.like,
    dislike: feeling.dislike,
    hate: feeling.hate,
  }));

export const ImportPerfumeSchema = z
  .object({
    name: z.string().trim().min(3).max(50),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido")
      .optional(),
    designerName: ImportNameSchema,
    type: z.nativeEnum(PerfumeType),
    gender: z.nativeEnum(Gender),
    releaseYear: z.number().int().min(1000).max(9999).optional().nullable(),
    description: z.string().trim().min(1).optional().nullable(),
    image: z
      .string()
      .refine(
        (value) => value.startsWith("/") || URL.canParse(value),
        "URL o ruta local inválida"
      )
      .optional()
      .nullable(),
    sourceUrl: z.string().url("URL de origen inválida").optional(),
    price: z.number().min(0),
    discount: z.number().int().min(0).max(100).default(0),
    stock: z.number().int().min(0).default(0),
    remainingMl: z.number().int().min(0).max(100).default(100),
    rating: z.number().min(0).max(5).optional(),
    reviewCount: z.number().int().min(0).optional(),
    notes: z
      .object({
        TOP: z.array(ImportNameSchema).default([]),
        HEART: z.array(ImportNameSchema).default([]),
        BASE: z.array(ImportNameSchema).default([]),
      })
      .optional(),
    accords: z
      .array(
        z.object({
          name: ImportNameSchema,
          percentage: z.number().min(0).max(100),
        })
      )
      .optional(),
    community: z
      .object({
        season: z
          .object({
            winter: ImportVoteCountSchema,
            spring: ImportVoteCountSchema,
            summer: ImportVoteCountSchema,
            autumn: ImportVoteCountSchema,
          })
          .optional(),
        timeOfDay: z
          .object({
            day: ImportVoteCountSchema,
            night: ImportVoteCountSchema,
          })
          .optional(),
        longevity: ImportLongevitySchema.optional(),
        sillage: z
          .object({
            soft: ImportVoteCountSchema,
            moderate: ImportVoteCountSchema,
            heavy: ImportVoteCountSchema,
            huge: ImportVoteCountSchema,
          })
          .optional(),
        feeling: ImportFeelingSchema.optional(),
      })
      .optional(),
  })
  .transform((data) => ({
    ...data,
    slug: data.slug || createPerfumeSlug(data.name),
  }))
  .superRefine((data, context) => {
    const noteNames = new Map<string, string>();
    const accordNames = new Set<string>();

    for (const stage of [NoteStage.TOP, NoteStage.HEART, NoteStage.BASE]) {
      data.notes?.[stage].forEach((name, index) => {
        const normalizedName = name.toLocaleLowerCase("es");
        const previousStage = noteNames.get(normalizedName);
        if (previousStage) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            message: `La nota ya está asignada a ${previousStage}.`,
            path: ["notes", stage, index],
          });
        } else {
          noteNames.set(normalizedName, stage);
        }
      });
    }

    data.accords?.forEach((accord, index) => {
      const normalizedName = accord.name.toLocaleLowerCase("es");
      if (accordNames.has(normalizedName)) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "El acorde está duplicado.",
          path: ["accords", index, "name"],
        });
      }
      accordNames.add(normalizedName);
    });
  });

export const ImportPerfumesSchema = z
  .array(ImportPerfumeSchema)
  .min(1, "El archivo debe contener al menos un perfume.")
  .superRefine((perfumes, context) => {
    const slugs = new Map<string, number>();
    const names = new Map<string, number>();

    perfumes.forEach((perfume, index) => {
      const normalizedName = perfume.name.toLocaleLowerCase("es");
      const previousSlugIndex = slugs.get(perfume.slug);
      const previousNameIndex = names.get(normalizedName);

      if (previousSlugIndex !== undefined) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: `El slug ya se usa en el perfume ${previousSlugIndex + 1}.`,
          path: [index, "slug"],
        });
      } else {
        slugs.set(perfume.slug, index);
      }

      if (previousNameIndex !== undefined) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: `El nombre ya se usa en el perfume ${previousNameIndex + 1}.`,
          path: [index, "name"],
        });
      } else {
        names.set(normalizedName, index);
      }
    });
  });

export type ImportPerfumeInput = z.infer<typeof ImportPerfumeSchema>;
