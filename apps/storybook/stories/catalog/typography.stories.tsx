import { Typography } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Заголовки, абзацы, текст и ссылки. Поддерживает копирование и сокращение текста. */
const meta = {
  title: "Компоненты/Основы/Typography",
  component: Typography,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <section className="catalog-reading">
      <Typography.Title level={3}>Обновление кабинета</Typography.Title>
      <Typography.Paragraph>
        Команда завершила первый этап. В следующем спринте проверим навигацию и формы.
      </Typography.Paragraph>
      <Typography.Text type="secondary">Последнее обновление 9 декабря</Typography.Text>
      <br />
      <Typography.Text copyable>ATLAS-42</Typography.Text>
    </section>
  ),
};
