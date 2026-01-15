import { Dispatch, SetStateAction, useState } from "react"

import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { defaultState, vehicleSchema } from "@/models/vehicle"
import type { VehicleFormType } from "@/models/vehicle"

import type { Make, Model, Badge } from "@/assets/vehiclePayload"

const BASE_URL = "http://localhost:3000"

type ServerResponse = {
  logbook: string
  vehicle: {
    make: Make
    model: Model<Make>
    badge: Badge<Make, Model<Make>>
  }
}

type SubmitLogbookParams = {
  data: VehicleFormType
  setServerResponse: Dispatch<SetStateAction<ServerResponse | undefined>>
}

const submitLogbook = async (params: SubmitLogbookParams) => {
  const { data, setServerResponse } = params
  const formData = new FormData()

  formData.append("make", data.make)
  formData.append("model", data.model)
  formData.append("badge", data.badge)

  if (data.logbook) {
    formData.append("logbook", data.logbook)
  } else {
    console.error("No logbook file selected")
    return
  }

  const res = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  })

  if (!res.ok) {
    throw new Error("Upload failed")
  }

  const result = await res.json()
  console.log(result, "result")
  setServerResponse(result)
}

function useVehicle() {
  const [serverResponse, setServerResponse] = useState<ServerResponse>()

  const form = useForm<VehicleFormType>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: defaultState,
    mode: "onChange",
  })

  const makeValue = useWatch({ control: form.control, name: "make" }) as Make
  const modelValue = useWatch({
    control: form.control,
    name: "model",
  }) as Model<typeof makeValue>

  return {
    callbacks: {
      submitLogbook: (data: VehicleFormType) =>
        submitLogbook({ data, setServerResponse }),
    },
    form,
    makeValue,
    modelValue,
    serverResponse,
  }
}

export default useVehicle
