import { PrintableReport } from "@/components/export/PrintableReport";
import { ScreeningStoreProvider } from "@/hooks/use-screening-store";
import { RouterProvider } from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { router } from "./router";
import "@/styles/print.css";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ScreeningStoreProvider>
        <RouterProvider router={router} />
        <PrintableReport />
      </ScreeningStoreProvider>
    </ThemeProvider>
  );
}
