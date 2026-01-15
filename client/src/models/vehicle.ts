import * as z from "zod"

export const vehicleSchema = z.object({
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  badge: z.string().min(1, "Badge is required"),
  logbook: z
    .custom<File>((val) => val instanceof File, "Logbook file is required")
    .refine((file) => file && file.size > 0, "Logbook file is required"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

// Use z.infer to guarantee the types match exactly
export type VehicleFormType = z.infer<typeof vehicleSchema>

export const defaultState: Partial<VehicleFormType> = {
  badge: "",
  logbook: undefined,
  make: "",
  model: "",
}
