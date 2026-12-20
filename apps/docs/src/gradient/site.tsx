import { createRoot } from "react-dom/client";
import { useAppearance } from "../appearance";
import { href } from "../links";
import { GradientEditor } from "./editor";

function App() {
  const { settings, update } = useAppearance();
  return <GradientEditor home={href("/")} original={settings.mesh}
    onApply={mesh => {
      const saved = update({ palette: "vanilla-pizda", mesh, accent: null, buttonGradient: true });
      if (saved) location.assign(href("/docs/theming") + "#settings");
      return saved;
    }} />;
}

createRoot(document.getElementById("root")!).render(<App />);
