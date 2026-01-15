import { Hono } from "hono"
import { cors } from "hono/cors"

const app = new Hono()

app.use(cors())

app.get("/health", (c) => {
  return c.text("Hello Hono!")
})

app.post("/upload", async (c) => {
  const body = await c.req.parseBody()

  const make = body.make?.toString()
  const model = body.model?.toString()
  const badge = body.badge?.toString()
  const file = body.logbook as File | undefined

  if (!make || !model || !badge || !file) {
    return c.json({ error: "Missing required fields" }, 400)
  }

  if (!file.type.includes("text")) {
    return c.json({ error: "Invalid file type" }, 400)
  }

  const logbookText = await file.text()

  return c.json(
    {
      vehicle: {
        make,
        model,
        badge,
      },
      logbook: logbookText,
    },
    { status: 200 }
  )
})

// app.get("/hello", async (c) => {
//   const data = {
//     message: "Hello!",
//     success: true,
//   }

//   return c.json(data, { status: 200 })
// })

export default app
