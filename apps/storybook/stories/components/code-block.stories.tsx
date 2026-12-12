import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/CodeBlock",
  component: CodeBlock,
  parameters: { docs: {
    description: { component: "Вывод кода с номерами строк, переносом, подсветкой и копированием. Передай language в CodeBlockContent, чтобы включить подсветку." },
    story: { height: "250px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader><CodeBlockTitle>orders.ts</CodeBlockTitle>
        <CodeBlockActions><CodeBlockCopyButton value={'const count: number = 42;\nconsole.log(count);'} /></CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent language="typescript" lineNumbers>{'const count: number = 42;\nconsole.log(count);'}</CodeBlockContent>
    </CodeBlock>
  ),
};
