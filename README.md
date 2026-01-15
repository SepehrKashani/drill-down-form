# Vehicle Selection Form

A full-stack TypeScript application for selecting vehicles and uploading logbooks. Built as a technical assignment demonstrating modern web development practices with a focus on type safety, user experience, and clean code architecture.

## 🛠️ Tech Stack

### Frontend

| Technology                                     | Purpose                                                                 |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| [React 19](https://react.dev)                  | UI library for building component-based interfaces                      |
| [TypeScript](https://www.typescriptlang.org)   | Static type checking for enhanced developer experience and code quality |
| [Vite](https://vitejs.dev)                     | Next-generation frontend build tool with fast HMR                       |
| [TanStack Router](https://tanstack.com/router) | Type-safe routing with file-based route generation                      |
| [React Hook Form](https://react-hook-form.com) | Performant form handling with minimal re-renders                        |
| [Zod](https://zod.dev)                         | Schema validation with TypeScript type inference                        |
| [Tailwind CSS v4](https://tailwindcss.com)     | Utility-first CSS framework for rapid UI development                    |
| [shadcn/ui](https://ui.shadcn.com)             | Accessible, customizable component primitives built on Radix UI         |
| [Lucide React](https://lucide.dev)             | Beautiful, consistent icon set                                          |
| [Sonner](https://sonner.emilkowal.ski)         | Toast notifications with a clean API                                    |

### Backend

| Technology                                   | Purpose                                           |
| -------------------------------------------- | ------------------------------------------------- |
| [Hono](https://hono.dev)                     | Lightweight, ultrafast web framework for the edge |
| [TypeScript](https://www.typescriptlang.org) | End-to-end type safety                            |

### Infrastructure

| Technology                   | Purpose                                               |
| ---------------------------- | ----------------------------------------------------- |
| [Bun](https://bun.sh)        | Fast JavaScript runtime and package manager           |
| [Turbo](https://turbo.build) | Monorepo build orchestration with intelligent caching |

## 📁 Project Structure

```
.
├── client/                     # React frontend application
│   ├── src/
│   │   ├── assets/             # Static assets and data definitions
│   │   │   └── vehiclePayload.ts   # Vehicle makes, models, and badges data
│   │   ├── components/
│   │   │   ├── FileUploadZone/     # Drag-and-drop file upload component
│   │   │   ├── PageContent/
│   │   │   │   └── LogbookForm/    # Main form with vehicle selection
│   │   │   │       └── components/
│   │   │   │           ├── PredefinedVehicles/  # Quick-select vehicle buttons
│   │   │   │           └── UploadLogbook/       # Logbook upload section
│   │   │   ├── ThemeProvider/      # Dark/light theme context
│   │   │   ├── ThemeToggle/        # Theme switcher dropdown
│   │   │   └── ui/                 # shadcn/ui components
│   │   ├── hooks/
│   │   │   └── useVehicle.ts       # Form state and submission logic
│   │   ├── lib/
│   │   │   └── utils.ts            # Utility functions (cn, stringToTitleCase)
│   │   ├── models/
│   │   │   └── vehicle.ts          # Zod schema and TypeScript types
│   │   └── routes/                 # TanStack Router file-based routes
│   └── index.html
├── server/                     # Hono backend API
│   └── src/
│       └── index.ts            # API routes and file handling
├── package.json                # Root package.json with workspaces
├── turbo.json                  # Turbo build configuration
└── tsconfig.json               # Shared TypeScript configuration
```

## ✨ Features Implemented

### 1. Cascading Dropdown Selection (Drill-Down Form)

The form implements a hierarchical vehicle selection system with three dependent dropdowns:

- **Make** → **Model** → **Badge**

**Key Implementation Details:**

- Each dropdown only appears after the previous selection is made
- Changing a parent selection resets dependent fields
- Uses `useWatch` from React Hook Form for reactive updates
- Conditional rendering with `hidden` class (not conditional mounting) to preserve form state

```tsx
// Example: Model dropdown only shows when make is selected
<Field className={cn("w-full sm:max-w-sm", !makeValue && "hidden")}>
  <Select disabled={!makeValue}>
    {/* Model options filtered by selected make */}
  </Select>
</Field>
```

### 2. Strongly Typed Vehicle Data

The vehicle payload uses TypeScript's `as const` assertion with derived types for complete type safety:

```typescript
export const MODELS = {
  ford: {
    Ranger: ["Raptor", "Raptor X", "Wildtrak"],
    Falcon: ["XR6", "XR6 Turbo", "XR8"],
    "Falcon Ute": ["XR6", "XR6 Turbo"],
  },
  bmw: {
    "130d": ["xDrive 26d", "xDrive 30d"],
    "240i": ["xDrive 30d", "xDrive 50d"],
    "320e": ["xDrive 75d", "xDrive 80d", "xDrive 85d"],
  },
  tesla: {
    "Model 3": ["Performance", "Long Range", "Dual Motor"],
  },
} as const

// Derived types for type-safe access
export type Make = keyof VehicleModels
export type Model<M extends Make> = keyof VehicleModels[M]
export type Badge<
  M extends Make,
  T extends Model<M>,
> = VehicleModels[M][T][keyof VehicleModels[M][T]]
```

### 3. Predefined Vehicle Quick Selection

Users can quickly populate the form with predefined vehicle configurations:

- Tesla Model 3 Performance
- Ford Ranger Raptor
- BMW 130d xDrive 26d

**Challenge Solved:** Initially, clicking predefined vehicle buttons required multiple clicks due to React's state batching. This was resolved using `flushSync` from React DOM to force synchronous updates:

```tsx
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
```

### 4. File Upload with Drag & Drop

A custom file upload zone supporting:

- **Drag and drop** file upload
- **Click to browse** file selection
- **Progress indicator** during upload simulation
- **File type validation** (only `.txt` files accepted)
- **File size display** with human-readable formatting
- **Remove file** functionality that properly invalidates the form

**Form Integration:**

The file upload uses `useController` from React Hook Form to integrate with form state and validation:

```tsx
const {
  field: { onChange },
} = useController({
  name: "logbook",
  control: form.control,
})
```

### 5. Form Validation with Zod

Comprehensive form validation ensuring all fields are required before submission:

```typescript
export const vehicleSchema = z.object({
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  badge: z.string().min(1, "Badge is required"),
  logbook: z
    .custom<File>((val) => val instanceof File, "Logbook file is required")
    .refine((file) => file && file.size > 0, "Logbook file is required"),
})
```

The submit button is disabled until all fields pass validation, including the file upload.

### 6. Dark/Light Theme Support

Full theme support with:

- System preference detection
- Manual theme toggle (Light/Dark/System)
- Persistent theme selection via localStorage
- Smooth transitions between themes

### 7. Backend API

Simple but functional Hono backend with:

- **CORS enabled** for cross-origin requests
- **Health check endpoint** (`GET /health`)
- **File upload endpoint** (`POST /upload`) accepting multipart form data
- **Validation** of required fields and file type
- **Text file parsing** and response

```typescript
app.post("/upload", async (c) => {
  const body = await c.req.parseBody()

  const make = body.make?.toString()
  const model = body.model?.toString()
  const badge = body.badge?.toString()
  const file = body.logbook as File | undefined

  if (!make || !model || !badge || !file) {
    return c.json({ error: "Missing required fields" }, 400)
  }

  const logbookText = await file.text()

  return c.json({
    vehicle: { make, model, badge },
    logbook: logbookText,
  })
})
```

### 8. Response Display

After successful form submission, the server response is displayed showing:

- Selected vehicle details (Make, Model, Badge)
- Parsed logbook content

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.0 or higher

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd vehicle-selection-form

# Install dependencies
bun install
```

### Development

```bash
# Run both client and server in development mode
bun run dev

# Or run individually
bun run dev:client    # Vite dev server on http://localhost:5173
bun run dev:server    # Hono server on http://localhost:3000
```

### Building

```bash
# Build all packages
bun run build

# Build individually
bun run build:client
bun run build:server
```

## 🎯 Technical Decisions

### Why `hidden` class instead of conditional rendering?

For the cascading dropdowns, I chose to always render all `Controller` components but toggle visibility with the `hidden` class. This prevents the form fields from being unmounted and losing their values when parent selections change during predefined vehicle selection.

### Why `flushSync` for predefined vehicles?

React batches state updates for performance, but this caused issues with dependent form fields. Using `flushSync` ensures each field value is committed to the DOM before setting the next, preventing race conditions with `useWatch`.

### Why Zod for validation?

Zod provides runtime validation with automatic TypeScript type inference, eliminating the need to maintain separate type definitions and validation schemas.

### Why TanStack Router?

TanStack Router offers fully type-safe routing with file-based route generation, providing excellent developer experience and catching routing errors at compile time.

## 📝 License

This project was created as a technical assignment.
