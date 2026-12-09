import { Col, Grid, Row, Tag } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Адаптивная сетка из `Row` и `Col`. Хук `Grid.useBreakpoint()` возвращает активные брейкпоинты. */
const meta = {
  title: "Компоненты/Компоновка/Grid",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Адаптивная сетка",
  render: function GridExample() {
    const screens = Grid.useBreakpoint();

    return (
      <div className="story-stack catalog-reading">
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12}><div className="catalog-tile">План</div></Col>
          <Col xs={24} sm={12}><div className="catalog-tile">Факт</div></Col>
        </Row>
        <div className="story-row" aria-label="Активные брейкпоинты">
          {Object.entries(screens).map(([name, active]) => active && <Tag key={name}>{name}</Tag>)}
        </div>
      </div>
    );
  },
};
