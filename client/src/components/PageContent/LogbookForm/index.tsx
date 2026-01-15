import { Award, Car, Package } from "lucide-react"
import { Controller, useWatch } from "react-hook-form"
import { flushSync } from "react-dom"

import { cn, stringToTitleCase } from "@/lib/utils"

import { Badge as BadgeComponent } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Form } from "@/components/ui/form"
import { Label } from "@/components/ui/label"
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
  const { form } = vehicleFormPayload

  const makeValue = useWatch({ control: form.control, name: "make" }) as Make
  const modelValue = useWatch({
    control: form.control,
    name: "model",
  }) as Model<typeof makeValue>

  const onSubmit = (data: VehicleFormType) => {
    console.log("data", data)
  }

  const handleVehicleSelect = (make: string, model: string, badge: string) => {
    flushSync(() => {
      form.setValue("make", make, { shouldDirty: true, shouldTouch: true })
    })
    flushSync(() => {
      form.setValue("model", model, { shouldDirty: true, shouldTouch: true })
    })
    flushSync(() => {
      form.setValue("badge", badge, { shouldDirty: true, shouldTouch: true })
    })
  }

  return (
    <div>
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

          <Label className='text-md font-semibold'>Select a vehicle</Label>

          <div className='grid grid-cols-3 gap-4 h-auto w-full justify-start items-start text-left'>
            {preDefinedVehicles.map((vehicle, index) => {
              const { badge, make, model } = vehicle

              return (
                <Button
                  key={index}
                  variant='outline'
                  type='button'
                  onClick={() => handleVehicleSelect(make, model, badge)}
                  className='group w-full h-auto px-4 py-3 mt-4 flex flex-col gap-2 items-start text-left hover:bg-muted/50'
                >
                  {/* Make */}
                  <div className='flex w-full items-center gap-2 font-medium'>
                    <Car className='size-4 text-primary' />
                    <span>
                      {make === "bmw"
                        ? make.toUpperCase()
                        : stringToTitleCase(make)}
                    </span>

                    <BadgeComponent
                      size='sm'
                      variant='default'
                      className='ml-auto bg-violet-500 text-white dark:bg-violet-600'
                    >
                      Make
                    </BadgeComponent>
                  </div>

                  {/* Model */}
                  <div className='flex w-full items-center gap-2 text-sm text-muted-foreground'>
                    <Package className='size-4' />
                    <span>{model}</span>

                    <BadgeComponent
                      size='sm'
                      variant='default'
                      className='ml-auto bg-violet-500 text-white dark:bg-violet-600'
                    >
                      Model
                    </BadgeComponent>
                  </div>

                  {/* Badge */}
                  <div className='flex w-full items-center gap-2 text-sm text-muted-foreground'>
                    <Award className='size-4' />
                    <span>{badge}</span>

                    <BadgeComponent
                      size='sm'
                      variant='default'
                      className='ml-auto bg-violet-500 text-white dark:bg-violet-600'
                    >
                      Badge
                    </BadgeComponent>
                  </div>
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
