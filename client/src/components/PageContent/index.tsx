import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/ThemeToggle"

import LogbookForm from "./LogbookForm"

const PageContent = () => {
  return (
    <div className='p-4 flex flex-col sm:mx-auto sm:w-full sm:max-w-6xl'>
      <div className='flex justify-between items-center'>
        <h1 className='text-3xl font-black'>Drill Down Form</h1>

        <div className='w-fit'>
          <ThemeToggle />
        </div>
      </div>

      <Card className='mt-4 sm:mx-auto sm:w-full'>
        <CardHeader>
          <CardTitle>Upload Logbook</CardTitle>

          <CardDescription>
            Please fill the form below or use our pre-defined options to
            upload/view a logbook
          </CardDescription>
        </CardHeader>

        <Separator />

        <CardContent>
          <LogbookForm />
        </CardContent>
      </Card>
    </div>
  )
}

export default PageContent
