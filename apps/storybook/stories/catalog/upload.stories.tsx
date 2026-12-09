import { InboxOutlined, Upload } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Выбирает файлы кликом или перетаскиванием. Поддерживает прогресс, проверку и собственный запрос. */
const meta = {
  title: "Компоненты/Ввод данных/Upload",
  component: Upload,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Upload.Dragger beforeUpload={() => false} multiple className="catalog-reading">
      <p className="ant-upload-drag-icon"><InboxOutlined /></p>
      <p className="ant-upload-text">Выбери файлы или перетащи их сюда</p>
      <p className="ant-upload-hint">В этом примере файлы остаются в браузере.</p>
    </Upload.Dragger>
  ),
};
