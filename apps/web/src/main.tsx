import "@fontsource/unbounded/400.css";
import "@fontsource/unbounded/600.css";
import "@fontsource/unbounded/800.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/lexend";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "./styles/global.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./router";

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, staleTime: 30_000 } },
});

// Bez <StrictMode>: podwójne montowanie efektów w trybie deweloperskim psuje <Html> z drei (etykiety i znaczniki
// scen 3D tworzą własny root Reacta i po ponownym zamontowaniu bywają puste). Produkcja i tak go nie używa.
createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>,
);
