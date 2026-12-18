import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@ebobo/ui";

export default function Example() {
  return (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>orders.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={"const count: number = 42;\nconsole.log(count);"} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent language="typescript" lineNumbers>
        {"const count: number = 42;\nconsole.log(count);"}
      </CodeBlockContent>
    </CodeBlock>
  );
}
