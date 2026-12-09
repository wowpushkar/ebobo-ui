import { useRef } from "react";
import { BackTop } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Устаревший API прокрутки наверх. Для новых экранов используй `FloatButton.BackTop`. */
const meta = {
  title: "Компоненты/Навигация/BackTop",
  component: BackTop,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function BackTopExample() {
    const target = useRef<HTMLDivElement>(null);

    return (
      <div className="catalog-float-frame">
        <div ref={target} className="catalog-scroll">
          <p>Прокрути вниз, чтобы увидеть кнопку</p>
          <ol>
            {Array.from({ length: 12 }, (_, index) => <li key={index}>Событие {index + 1}</li>)}
          </ol>
        </div>
        <BackTop target={() => target.current ?? window} visibilityHeight={40} className="catalog-float-button" />
      </div>
    );
  },
};
