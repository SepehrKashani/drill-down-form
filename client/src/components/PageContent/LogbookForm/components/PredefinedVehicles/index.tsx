import { Award, Car, Package } from "lucide-react"
import { flushSync } from "react-dom"

import { stringToTitleCase } from "@/lib/utils"

import { Badge as BadgeComponent } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { Label } from "@/components/ui/label"

import { useVehicleForm } from "@/hooks/useVehicle"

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

interface PredefinedVehiclesProps {
  form: ReturnType<typeof useVehicleForm>["form"]
}

const PredefinedVehicles = (props: PredefinedVehiclesProps) => {
  const { form } = props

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
    <>
      <Label className='text-md font-semibold'>Select a vehicle</Label>

      <div className='grid grid-cols-1 sm:grid-cols-3 sm:gap-2 h-auto w-full justify-start items-start text-left'>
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
              <div className='flex w-full items-center gap-2 font-medium'>
                <Car className='size-4 text-foreground' />
                <span>
                  {make === "bmw"
                    ? make.toUpperCase()
                    : stringToTitleCase(make)}
                </span>

                <BadgeComponent
                  size='sm'
                  variant='default'
                  className='ml-auto bg-blue-500 text-white dark:bg-blue-600'
                >
                  Make
                </BadgeComponent>
              </div>

              <div className='flex w-full items-center gap-2 text-sm text-muted-foreground'>
                <Package className='size-4' />
                <span>{model}</span>

                <BadgeComponent
                  size='sm'
                  variant='default'
                  className='ml-auto bg-blue-500 text-white dark:bg-blue-600'
                >
                  Model
                </BadgeComponent>
              </div>

              <div className='flex w-full items-center gap-2 text-sm text-muted-foreground'>
                <Award className='size-4' />
                <span>{badge}</span>

                <BadgeComponent
                  size='sm'
                  variant='default'
                  className='ml-auto bg-blue-500 text-white dark:bg-blue-600'
                >
                  Badge
                </BadgeComponent>
              </div>
            </Button>
          )
        })}
      </div>
    </>
  )
}

export default PredefinedVehicles
