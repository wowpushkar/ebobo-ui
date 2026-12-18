import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@ebobo/ui";
import { FileText } from "@ebobo/ui/icons";

export default function Example() {
  return (
    <Attachment>
      <AttachmentMedia>
        <FileText aria-hidden="true" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Отчёт за декабрь.csv</AttachmentTitle>
        <AttachmentDescription>CSV · 18 КБ</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  );
}
