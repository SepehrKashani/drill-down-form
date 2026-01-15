import { useState } from "react"
import { Controller, useWatch } from "react-hook-form"

import { cn, stringToTitleCase } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Form } from "@/components/ui/form"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import type { VehicleFormType } from "@/models/vehicle"

import { useVehicleForm } from "@/hooks/useVehicle"

import { MODELS } from "@/assets/vehiclePayload"
import type { Make, Model, Badge } from "@/assets/vehiclePayload"

import PredefinedVehicles from "./components/PredefinedVehicles"
import UploadLogbook from "./components/UploadLogbook"

type ServerResponse = {
  logbook: string
  vehicle: {
    make: Make
    model: Model<Make>
    badge: Badge<Make, Model<Make>>
  }
}
const LogbookForm = () => {
  const [serverResponse, setServerResponse] = useState<ServerResponse>()

  const vehicleFormPayload = useVehicleForm()
  const {
    form,
    form: { formState },
  } = vehicleFormPayload

  const makeValue = useWatch({ control: form.control, name: "make" }) as Make
  const modelValue = useWatch({
    control: form.control,
    name: "model",
  }) as Model<typeof makeValue>

  const onSubmit = async (data: VehicleFormType) => {
    const formData = new FormData()

    formData.append("make", data.make)
    formData.append("model", data.model)
    formData.append("badge", data.badge)

    console.log(data, "-----")
    if (data.logbook) {
      formData.append("logbook", data.logbook)
    } else {
      console.error("No logbook file selected")
      return
    }

    const res = await fetch("http://localhost:3000/upload", {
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

  console.log(formState, "fffff")
  return (
    <div>
      <Form {...form}>
        <form id='upload-logbook-form' onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className='flex gap-4 flex-col sm:flex-row'>
            <Controller
              name='make'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  className='w-full sm:max-w-sm'
                  data-invalid={fieldState.invalid}
                >
                  <FieldLabel htmlFor='form-select-make'>
                    Make <span className='text-red-500'>*</span>
                  </FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id='form-select-make'
                      className='min-w-30'
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder='Please select ...' />
                    </SelectTrigger>

                    <SelectContent>
                      {Object.keys(MODELS).map((make, index) => (
                        <SelectItem value={make} key={index}>
                          {make === "bmw"
                            ? make.toUpperCase()
                            : stringToTitleCase(make)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name='model'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  className={cn("w-full sm:max-w-sm", !makeValue && "hidden")}
                  data-invalid={fieldState.invalid}
                >
                  <FieldLabel htmlFor='form-select-model'>
                    Model <span className='text-red-500'>*</span>
                  </FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={!makeValue}
                  >
                    <SelectTrigger
                      id='form-select-model'
                      className='min-w-30'
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder='Please select ...' />
                    </SelectTrigger>

                    <SelectContent>
                      {makeValue &&
                        Object.keys(MODELS[makeValue])?.map((model, index) => (
                          <SelectItem value={model} key={index}>
                            {stringToTitleCase(model)}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name='badge'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  className={cn(
                    "w-full sm:max-w-sm",
                    (!makeValue || !modelValue) && "hidden"
                  )}
                  data-invalid={fieldState.invalid}
                >
                  <FieldLabel htmlFor='form-select-badge'>
                    Badge <span className='text-red-500'>*</span>
                  </FieldLabel>

                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={!makeValue || !modelValue}
                  >
                    <SelectTrigger
                      id='form-select-badge'
                      className='min-w-30'
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder='Please select ...' />
                    </SelectTrigger>

                    <SelectContent>
                      {makeValue &&
                        modelValue &&
                        Object.values(
                          MODELS?.[makeValue]?.[modelValue] ?? {}
                        )?.map((badge, index) => (
                          <SelectItem
                            key={index}
                            value={
                              badge as Badge<
                                typeof makeValue,
                                typeof modelValue
                              >
                            }
                          >
                            {stringToTitleCase(
                              badge as Badge<
                                typeof makeValue,
                                typeof modelValue
                              >
                            )}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <Separator className='my-8' />

          <PredefinedVehicles form={form} />

          <Separator className='my-8' />

          <UploadLogbook form={form} />

          <Separator className='my-8' />

          {serverResponse && (
            <pre className='bg-gray-100 dark:bg-gray-900 p-4 rounded-md border mt-6'>
              <code className='flex flex-col'>
                Make: {serverResponse.vehicle.make}
              </code>

              <code className='flex flex-col'>
                Model: {serverResponse.vehicle.model}
              </code>

              <code className='flex flex-col'>
                Badge: {serverResponse.vehicle.badge}
              </code>

              <Separator className='my-4' />

              <code className='block whitespace-pre-wrap wrap-break-word max-h-64 overflow-y-auto rounded text-sm'>
                {serverResponse.logbook}
              </code>
            </pre>
          )}

          <div className='mt-8 flex items-center justify-end space-x-3'>
            <Button
              type='submit'
              className='whitespace-nowrap'
              disabled={!formState.isValid}
            >
              Submit
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}

export default LogbookForm
