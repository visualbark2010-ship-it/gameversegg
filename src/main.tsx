import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { SitePagesProvider } from "@/components/site-pages.tsx"
import { SiteSettingsProvider } from "@/components/site-settings.tsx"
import { AuthProvider } from "@/lib/auth"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="gameverse-theme">
      <AuthProvider>
        <SiteSettingsProvider>
          <SitePagesProvider>
            <App />
          </SitePagesProvider>
        </SiteSettingsProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
)
