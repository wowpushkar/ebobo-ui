import { useRef } from "react";
import { Affix, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Закрепляет содержимое при прокрутке страницы или контейнера через `target`. */
const meta = {
  title: "Компоненты/Навигация/Affix",
  component: Affix,
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  name: "Пример",
  render: function AffixExample() {
    const target = useRef<HTMLDivElement>(null);

    return (
      <div ref={target} className="catalog-scroll">
        <p>Прокрути список задач</p>
        <Affix offsetTop={0} target={() => target.current}>
          <Button>Добавить задачу</Button>
        </Affix>
        <ol>
          {Array.from({ length: 10 }, (_, index) => <li key={index}>Задача {index + 1}</li>)}
        </ol>
      </div>
    );
  },
};
