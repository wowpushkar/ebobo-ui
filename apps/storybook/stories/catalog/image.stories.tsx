import { Image } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const exampleScreen = new URL("./example-screen.png", import.meta.url).href;

/** Изображение с просмотром в увеличенном виде, запасным содержимым и группировкой через `Image.PreviewGroup`. */
const meta = {
  title: "Компоненты/Отображение данных/Image",
  component: Image,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Image
      className="catalog-preview-image"
      width={320}
      src={exampleScreen}
      alt="Таблица заявок с поиском и фильтром по статусу"
    />
  ),
};
