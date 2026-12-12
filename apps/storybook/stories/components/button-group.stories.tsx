import { Button, ButtonGroup } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/ButtonGroup",
  id: "компоненты-формы-buttongroup",
  component: ButtonGroup,
  parameters: { docs: { description: { component: "Объединяет смежные действия. Поддерживает горизонтальную и вертикальную ориентацию.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, ButtonGroup } from "@ebobo/ui";


export function Example() {
  return (
    <ButtonGroup aria-label="Действия с отчётом">
      <Button variant="outline">Скачать</Button><Button variant="outline">Поделиться</Button>
    </ButtonGroup>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <ButtonGroup aria-label="Действия с отчётом">
      <Button variant="outline">Скачать</Button><Button variant="outline">Поделиться</Button>
    </ButtonGroup>
  ),
};
