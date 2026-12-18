import { ChevronDown, Download, FileCode, FileSpreadsheet, ListChecks } from "@ebobo/ui/icons";
import {
  Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia,
  AttachmentTitle, Button, CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader,
  CodeBlockTitle, Collapsible, CollapsibleContent, CollapsibleTrigger, Dialog, DialogContent, DialogDescription,
  DialogHeader, DialogTitle, DialogTrigger, Questionnaire, QuestionnaireActions, QuestionnaireChoice,
  QuestionnaireChoiceDescription, QuestionnaireChoices,
  QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireSubmit, QuestionnaireTitle,
} from "@ebobo/ui";
import { useState } from "react";

export type ReportFormat = "csv" | "json";
export type ReportGroup = "channel" | "status";
export type ReportFile = { name: string; format: ReportFormat; mime: string; content: string };

const sizes = new Intl.NumberFormat("ru", { maximumFractionDigits: 1 });
const exportSteps = [{ name: "format", required: true }, { name: "group", required: true }];

export function ReportAttachment({ file, download }: { file: ReportFile; download: () => void }) {
  const size = new Blob([file.content]).size;
  const displaySize = size < 1024 ? size + " Б" : sizes.format(size / 1024) + " КБ";
  const code = file.content.replace(/^\uFEFF/, "").replaceAll("\r\n", "\n");
  const Icon = file.format === "json" ? FileCode : FileSpreadsheet;

  return (
    <Collapsible className="grid gap-3 border-t pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">Файл отчёта</h3>
        <CollapsibleTrigger asChild>
          <Button size="sm" variant="outline" className="group">Просмотр файла
            <ChevronDown className="transition-transform group-data-open:rotate-180" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <Attachment className="w-full flex-nowrap" size="sm">
        <AttachmentMedia><Icon /></AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{file.name}</AttachmentTitle>
          <AttachmentDescription>{file.format.toUpperCase()} · {displaySize}</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction size="icon-sm" aria-label="Скачать файл отчёта" title="Скачать файл отчёта" onClick={download}><Download /></AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <CollapsibleContent>
        <CodeBlock size="sm">
          <CodeBlockHeader>
            <CodeBlockTitle>{file.name}</CodeBlockTitle>
            <CodeBlockActions><CodeBlockCopyButton value={code} /></CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent className="max-h-60" aria-label="Содержимое файла"
            lineNumbers language={file.format === "json" ? "json" : undefined}>{code}</CodeBlockContent>
        </CodeBlock>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function ReportExportWizard({ format, group, onApply }: {
  format: ReportFormat;
  group: ReportGroup;
  onApply: (settings: { format: ReportFormat; group: ReportGroup }) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline" className="justify-self-start"><ListChecks />Мастер экспорта</Button></DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Настроить экспорт</DialogTitle>
          <DialogDescription>Выбери формат файла и способ группировки строк.</DialogDescription>
        </DialogHeader>
        <Questionnaire items={exportSteps} onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          onApply({ format: fields.get("format") === "json" ? "json" : "csv", group: fields.get("group") === "status" ? "status" : "channel" });
          setOpen(false);
        }}>
          <QuestionnaireItem name="format" required>
            <QuestionnaireTitle>1. Формат файла</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="csv" defaultChecked={format === "csv"}>
                CSV <QuestionnaireChoiceDescription>Для открытия в таблицах</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="json" defaultChecked={format === "json"}>
                JSON <QuestionnaireChoiceDescription>Для передачи данных в приложение</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireItem name="group" required>
            <QuestionnaireTitle>2. Группировка</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="channel" defaultChecked={group === "channel"}>По каналам продаж</QuestionnaireChoice>
              <QuestionnaireChoice value="status" defaultChecked={group === "status"}>По статусам заказов</QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions className="mt-4">
            <QuestionnairePrevious>Назад</QuestionnairePrevious><QuestionnaireNext>Дальше</QuestionnaireNext>
            <QuestionnaireSubmit>Применить настройки</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      </DialogContent>
    </Dialog>
  );
}
