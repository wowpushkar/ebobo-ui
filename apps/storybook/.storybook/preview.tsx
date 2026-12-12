import { EboboProvider } from "@ebobo/ui";
import type { Preview } from "@storybook/react-vite";
import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
  initialGlobals: { theme: "light", density: "comfortable" },
  globalTypes: {
    theme: {
      description: "Цветовая схема Ebobo UI",
      toolbar: { title: "Тема", icon: "paintbrush", dynamicTitle: true, items: [
        { value: "light", title: "Светлая" },
        { value: "dark", title: "Тёмная" },
        { value: "system", title: "Системная" },
      ] },
    },
    density: {
      description: "Высота основных контролов",
      toolbar: { title: "Плотность", icon: "sidebar", dynamicTitle: true, items: [
        { value: "comfortable", title: "Обычная" },
        { value: "compact", title: "Компактная" },
      ] },
    },
  },
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
    docs: { story: { inline: false, height: "250px" } },
    options: { storySort: { method: "alphabetical", order: ["Начало работы", "Темизация", "Токены", "Компоненты", "Сценарии"] } },
  },
  decorators: [
    (Story, { globals, parameters }) => (
      parameters.manageTheme
        ? <div className="story-stage"><Story /></div>
        : (
          <EboboProvider theme={globals.theme} density={globals.density}>
            <div className="story-stage"><Story /></div>
          </EboboProvider>
        )
    ),
  ],
};

export default preview;
