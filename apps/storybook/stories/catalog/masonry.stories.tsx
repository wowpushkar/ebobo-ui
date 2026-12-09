import { Masonry, Card } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Колонки с карточками разной высоты. Количество колонок можно менять по брейкпоинтам. */
const meta = {
  title: "Компоненты/Отображение данных/Masonry",
  component: Masonry,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Masonry
      className="catalog-reading"
      columns={{ xs: 1, sm: 2 }}
      gutter={12}
      items={notes.map((data) => ({ key: data.title, data }))}
      itemRender={({ data }) => <Card size="small" title={data.title}>{data.content}</Card>}
    />
  ),
};

const notes = [
  { title: "Заметки", content: "Критерии готовности интерфейса." },
  { title: "Доступы", content: "Редактирование открыто команде. Гости могут просматривать отчёты." },
  { title: "Файлы", content: "Три макета готовы к ревью." },
  { title: "Итоги", content: "Следующий этап начнётся после согласования." },
];
