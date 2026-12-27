import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/unbounded/800.css";
import { Lab } from "./Lab";
import "./motion.css";

createRoot(document.getElementById("root")!).render(<Lab />);
