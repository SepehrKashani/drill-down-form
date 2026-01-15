import { createRootRoute, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"

import { ThemeProvider } from "@/components/ThemeProvider"
import { Toaster } from "@/components/ui/sonner"

export const Route = createRootRoute({
  component: () => (
    <>
      <ThemeProvider>
        <Outlet />

        <Toaster position='top-right' richColors />
      </ThemeProvider>

      <TanStackRouterDevtools />
    </>
  ),
})
