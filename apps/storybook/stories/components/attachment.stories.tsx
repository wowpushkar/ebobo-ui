import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@ebobo/ui";
import { FileText } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Attachment",
  component: Attachment,
  parameters: { docs: {
    description: { component: "Карточка вложения с именем, размером, состоянием и действием. Загружать и хранить файл может приложение." },
    story: { height: "250px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <Attachment>
      <AttachmentMedia><FileText aria-hidden="true" /></AttachmentMedia>
      <AttachmentContent><AttachmentTitle>Отчёт за декабрь.csv</AttachmentTitle><AttachmentDescription>CSV · 18 КБ</AttachmentDescription></AttachmentContent>
    </Attachment>
  ),
};
