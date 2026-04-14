import { RouterProvider, createRouter } from "@tanstack/react-router";
import { type ReactNode, useEffect } from "react";
import { routeTree } from "./router";
import { useLangStore, useThemeStore } from "./store";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function AppInit({ children }: { children: ReactNode }) {
  const language = useLangStore((s) => s.language);
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    // Restore theme
    document.documentElement.classList.toggle("dark", theme === "dark");
    // Restore language direction
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [theme, language]);

  return <>{children}</>;
}

export default function App() {
  return (
    <AppInit>
      <RouterProvider router={router} />
    </AppInit>
  );
}
