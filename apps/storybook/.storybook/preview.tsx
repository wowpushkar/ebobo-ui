import { UiProvider } from "@pushkar/ui";
import type { Preview } from "@storybook/react-vite";
import "@pushkar/ui/styles.css";
import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
  initialGlobals: { colorScheme: "light", density: "comfortable" },
  globalTypes: {
    colorScheme: {
      description: "Цветовая схема компонентов",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Светлая" },
          { value: "dark", title: "Тёмная" },
          { value: "system", title: "Системная" },
        ],
      },
    },
    density: {
      description: "Плотность интерфейса",
      toolbar: {
        icon: "sidebar",
        dynamicTitle: true,
        items: [
          { value: "comfortable", title: "Обычная" },
          { value: "compact", title: "Компактная" },
        ],
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
    options: { storySort: { order: ["Начало работы", "Компоненты", "Сценарии"] } },
  },
  decorators: [
    (Story, { globals }) => (
      <UiProvider colorScheme={globals.colorScheme} density={globals.density}>
        <div className="story-stage"><Story /></div>
      </UiProvider>
    ),
  ],
};

export default preview;
