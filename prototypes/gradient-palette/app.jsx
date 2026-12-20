import React from "react"
import { createRoot } from "react-dom/client"
import { GradientEditor } from "../../apps/docs/src/gradient/editor.tsx"

createRoot(document.getElementById("root")).render(
  <GradientEditor home="https://denpushkar.ru/ebobo-ui/" />
)
