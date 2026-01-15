import { Label } from "@/components/ui/label"
import FileUploadZone from "@/components/FileUploadZone"

import { useVehicleForm } from "@/hooks/useVehicle"

interface PredefinedVehiclesProps {
  form: ReturnType<typeof useVehicleForm>["form"]
}

const UploadLogbook = (props: PredefinedVehiclesProps) => {
  return (
    <>
      <Label className='text-md font-semibold'>Upload Logbook</Label>

      <FileUploadZone form={props.form} />
    </>
  )
}

export default UploadLogbook
