import { Col, Row } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Колонка внутри `Row`. Пропсы брейкпоинтов задают ширину на разных экранах. */
const meta = {
  title: "Компоненты/Компоновка/Col",
  component: Col,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Row gutter={[12, 12]} className="catalog-reading">
      <Col xs={24} sm={8}><div className="catalog-tile">Фильтры</div></Col>
      <Col xs={24} sm={16}><div className="catalog-tile">Список проектов</div></Col>
    </Row>
  ),
};
