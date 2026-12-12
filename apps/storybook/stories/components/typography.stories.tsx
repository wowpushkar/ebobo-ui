import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Typography",

  parameters: { docs: {
    description: { component: "Типографика Ebenya собрана из семантических HTML-элементов и шкалы размеров Ebobo UI. Шрифт берётся из настроек темы." },
    story: { height: "310px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <article className="grid max-w-lg gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">Отчёт по продажам</h1>
      <p className="text-base leading-relaxed">Сводка заказов и выручки за выбранный период.</p>
      <h2 className="text-xl font-semibold tracking-tight">Каналы продаж</h2>
      <ul className="list-disc space-y-1 ps-5 text-sm"><li>Интернет-магазин</li><li>Розница</li></ul>
      <p className="text-xs text-muted-foreground">Обновлено в 11:00</p>
    </article>
  ),
};
