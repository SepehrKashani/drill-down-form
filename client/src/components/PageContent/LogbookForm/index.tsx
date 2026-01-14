import { Award, Car, Package, Save, Trash2, UploadCloud } from "lucide-react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"

import { Label } from "@/components/ui/label"

import type { VehicleFormType } from "@/models/vehicle"

import { useVehicleForm } from "@/hooks/useVehicle"
import { Form } from "@/components/ui/form"
import { Controller } from "react-hook-form"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { MODELS } from "@/assets/vehiclePayload"
import type { Make, Model, Badge } from "@/assets/vehiclePayload"

import { stringToTitleCase } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

const preDefinedVehicles = [
  {
    make: "tesla",
    model: "Model 3",
    badge: "Performance",
  },
  {
    make: "ford",
    model: "Ranger",
    badge: "Raptor",
  },
  {
    make: "bmw",
    model: "130d",
    badge: "xDrive 26d",
  },
]

const LogbookForm = () => {
  const vehicleFormPayload = useVehicleForm()
  const {
    form,
    form: {
      formState: { isSubmitting, isLoading },
      handleSubmit,
    },
  } = vehicleFormPayload

  const makeValue = form.watch("make") as Make
  const modelValue: Model<typeof makeValue> = form.watch("model") as Model<
    typeof makeValue
  >
  const badgeValue = form.watch("badge") as Badge<
    typeof makeValue,
    typeof modelValue
  >

  const onSubmit = (data: VehicleFormType) => {
    console.log("data", data)
  }

  console.log({ modelValue, makeValue, badgeValue })
  return (
    <div className=''>
      <Form {...form}>
        <form id='upload-logbook-form' onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className='flex flex-row'>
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
                      {Object.keys(MODELS).map((make) => (
                        <SelectItem value={make}>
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

            {makeValue && (
              <Controller
                name='model'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    className='w-full sm:max-w-sm'
                    data-invalid={fieldState.invalid}
                  >
                    <FieldLabel htmlFor='form-select-model'>
                      Model <span className='text-red-500'>*</span>
                    </FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id='form-select-model'
                        className='min-w-30'
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder='Please select ...' />
                      </SelectTrigger>

                      <SelectContent>
                        {Object.keys(MODELS[makeValue])?.map((model) => (
                          <SelectItem value={model}>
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
            )}

            {makeValue && modelValue && (
              <Controller
                name='badge'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    className='w-full sm:max-w-sm'
                    data-invalid={fieldState.invalid}
                  >
                    <FieldLabel htmlFor='form-select-badge'>
                      badge <span className='text-red-500'>*</span>
                    </FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id='form-select-badge'
                        className='min-w-30'
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder='Please select ...' />
                      </SelectTrigger>

                      <SelectContent>
                        {Object.values(
                          MODELS?.[makeValue]?.[modelValue] ?? {}
                        )?.map((badge) => (
                          <SelectItem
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
            )}
          </FieldGroup>

          <Separator className='my-8' />

          <Label className='text-md font-semibold'>Select a vehicle</Label>

          <div className='grid grid-cols-3 gap-4 h-auto w-full justify-start items-start text-left'>
            {preDefinedVehicles.map((vehicle, index) => {
              const { badge, make, model } = vehicle
              return (
                <Button
                  className='flex flex-col gap-4 h-auto items-start mt-4'
                  key={index}
                  variant={"outline"}
                >
                  <p className='flex gap-2 items-center'>
                    <Car className='size-5' />

                    {make === "bmw"
                      ? make.toUpperCase()
                      : stringToTitleCase(make)}
                  </p>

                  <p className='flex gap-2 items-center text-muted-foreground text-sm font-normal'>
                    <Package className='size-5' />
                    {model}
                  </p>

                  <p className='flex gap-2 items-center text-muted-foreground text-sm font-normal'>
                    <Award className='size-5' />
                    {badge}
                  </p>
                </Button>
              )
            })}
          </div>
        </form>
      </Form>
    </div>
  )
}
export default LogbookForm
