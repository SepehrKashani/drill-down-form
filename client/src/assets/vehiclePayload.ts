export const MODELS = {
  ford: {
    Ranger: ["Raptor", "Raptor X", "Wildtrak"],
    Falcon: ["XR6", "XR6 Turbo", "XR8"],
    "Falcon Ute": ["XR6", "XR6 Turbo"],
  },
  bmw: {
    "130d": ["xDrive 26d", "xDrive 30d"],
    "240i": ["xDrive 30d", "xDrive 50d"],
    "320e": ["xDrive 75d", "xDrive 80d", "xDrive 85d"],
  },
  tesla: {
    "Model 3": ["Performance", "Long Range", "Dual Motor"],
  },
} as const

export type VehicleModels = typeof MODELS
export type Make = keyof VehicleModels
export type Model<M extends Make> = keyof VehicleModels[M]
export type Badge<
  M extends Make,
  T extends Model<M>,
> = VehicleModels[M][T][keyof VehicleModels[M][T]]
