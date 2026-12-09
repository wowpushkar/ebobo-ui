import { Row, Col } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Строка 24-колоночной сетки с настраиваемыми промежутками `gutter`. */
const meta = {
  title: "Компоненты/Компоновка/Row",
  component: Row,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Row gutter={[12, 12]} className="catalog-reading">
      <Col span={8}><div className="catalog-tile">Входящие</div></Col>
      <Col span={8}><div className="catalog-tile">В работе</div></Col>
      <Col span={8}><div className="catalog-tile">Готово</div></Col>
    </Row>
  ),
};
