import { useState } from "react";
import { font } from "@ebobo/tokens";
import {
  Button, Card, Select, TextField, UiProvider, useFeedback, type UiProviderProps,
} from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

type ThemePreviewProps = Pick<UiProviderProps, "colorScheme" | "density">;

const fontOptions = [
  { label: "Системный", value: font.family },
  { label: "Georgia", value: "Georgia, serif" },
];

function ProjectForm() {
  const { message } = useFeedback();

  return (
    <Card title="Настройки проекта">
      <form className="story-form" onSubmit={(event) => {
        event.preventDefault();
        void message.success("Настройки сохранены");
      }}>
        <TextField name="project" label="Название проекта" defaultValue="Атлас" required />
        <label className="theme-field">
          Видимость
          <Select
            aria-label="Видимость"
            defaultValue="team"
            options={[
              { label: "Только команда", value: "team" },
              { label: "Все участники", value: "all" },
            ]}
          />
        </label>
        <div><Button htmlType="submit">Сохранить</Button></div>
      </form>
    </Card>
  );
}

function ThemePreview({ colorScheme, density }: ThemePreviewProps) {
  const [fontFamily, setFontFamily] = useState<string>(font.family);

  return (
    <div className="story-stack catalog-control">
      <label className="theme-field">
        Шрифт примера
        <Select
          aria-label="Шрифт примера"
          value={fontFamily}
          options={fontOptions}
          onValueChange={(value) => setFontFamily(value ?? font.family)}
        />
      </label>
      <UiProvider colorScheme={colorScheme} density={density} fontFamily={fontFamily}>
        <ProjectForm />
      </UiProvider>
    </div>
  );
}

/** Сравни тему, плотность и шрифт на одной форме. */
const meta = {
  title: "Темизация/Песочница",
  tags: ["!autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  name: "Песочница",
  render: (_, { globals }) => <ThemePreview colorScheme={globals.colorScheme} density={globals.density} />,
};
