import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { defaultState, vehicleSchema } from "@/models/vehicle"
import type { VehicleFormType } from "@/models/vehicle"

type UploadLogbookParams = {
  vehicle: VehicleFormType
}

const uploadLogbook = (params: UploadLogbookParams) => {
  console.log("Uploading logbook with params:", params)
}

type OptionsTypes = {
  vehicle?: VehicleFormType
}

export function useVehicleForm(options: Pick<OptionsTypes, "vehicle"> = {}) {
  const { vehicle } = options || {}

  const form = useForm<VehicleFormType>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: defaultState,
    values: vehicle,
    mode: "onChange",
  })

  return { form }
}

function useVehicle(options: OptionsTypes) {
  const { vehicle } = options || {}

  return {
    callbacks: {
      uploadLogbook: () => uploadLogbook({ vehicle }),
    },
  }
}

export default useVehicle
