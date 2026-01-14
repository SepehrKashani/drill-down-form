import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Separator } from "../ui/separator"
import LogbookForm from "./LogbookForm"

const PageContent = () => {
  return (
    <div className='my-20 flex flex-col gap-6 sm:mx-auto sm:w-full sm:max-w-6xl'>
      <h1 className='text-5xl font-black'>Drill Down Form</h1>

      <Card className='mt-4 sm:mx-auto sm:w-full'>
        <CardHeader>
          <CardTitle>Upload Logbook</CardTitle>
          <CardDescription>
            Please fill the form below or use our predefined options to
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
