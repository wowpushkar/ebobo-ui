import { useId, useRef } from "react";
import { Anchor } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Ссылки на разделы страницы с подсветкой текущего пункта во время прокрутки. */
const meta = {
  title: "Компоненты/Навигация/Anchor",
  component: Anchor,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function AnchorExample() {
    const target = useRef<HTMLDivElement>(null);
    const id = useId();
    const sections = ["Обзор", "Команда", "Доступ"];
    const items = sections.map((title, index) => ({ key: title, href: "#" + id + index, title }));

    return (
      <div className="catalog-reading">
        <Anchor direction="horizontal" affix={false} getContainer={() => target.current ?? window} items={items} />
        <div ref={target} className="catalog-scroll">
          {sections.map((title, index) => (
            <section className="catalog-anchor-section" id={id + index} key={title}>
              <strong>{title}</strong>
            </section>
          ))}
        </div>
      </div>
    );
  },
};
