import * as z from "zod"

export const vehicleSchema = z.object({
  id: z.string().optional(),
  make: z
    .string()
    .min(1, "Make is required")
    .max(100, "Make must be less than 100 characters"),
  model: z
    .string()
    .min(1, "Model is required")
    .max(100, "Model must be less than 100 characters"),
  badge: z
    .string()
    .min(1, "Badge is required")
    .max(100, "Badge must be less than 100 characters"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

// Use z.infer to guarantee the types match exactly
export type VehicleFormType = z.infer<typeof vehicleSchema>

export const defaultState: VehicleFormType = {
  id: "",
  make: "",
  model: "",
  badge: "",
}
