import { z } from "zod"

const createClubSchema = z.object({
  nombre: z
    .string()
    .min(2, "Nombre is required"),

  fundacion: z
    .number()
    .int()
    .positive(),

  pais: z
    .string()
    .min(2, "Pais is required"),

  localidad: z
    .string()
    .min(2, "Localidad is required"),

  estadio: z
    .string()
    .min(2, "Estadio is required")
})

const updateClubSchema = createClubSchema.partial()

export {
  createClubSchema,
  updateClubSchema
}