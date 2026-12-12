import { Marker, MarkerContent } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Marker",
  component: Marker,
  parameters: { docs: {
    description: { component: "Короткая метка для источника или сноски. asChild позволяет сделать метку ссылкой." },
    story: { height: "250px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <p className="max-w-sm text-sm">В отчёт вошли данные всех каналов.{" "}
      <Marker asChild><a href="#sources"><MarkerContent>Источники</MarkerContent></a></Marker>
    </p>
  ),
};
