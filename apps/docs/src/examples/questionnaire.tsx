import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSubmit,
  QuestionnaireTitle,
  Toaster,
} from "@ebobo/ui";
import { toast } from "sonner";

export default function Example() {
  return (
    <Questionnaire
      className="max-w-md rounded-lg border p-4"
      items={[
        { name: "format", required: true },
        { name: "name", required: true },
      ]}
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        toast.success(`Отчёт «${values.get("name")}» сохранён`);
      }}
    >
      <QuestionnaireItem name="format" required>
        <QuestionnaireTitle>Формат отчёта</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="csv">CSV</QuestionnaireChoice>
          <QuestionnaireChoice value="json">JSON</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="name" required>
        <QuestionnaireTitle>Название отчёта</QuestionnaireTitle>
        <QuestionnaireDescription>Например, «Продажи за месяц».</QuestionnaireDescription>
        <QuestionnaireInput aria-label="Название" />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious>Назад</QuestionnairePrevious>
        <QuestionnaireNext>Дальше</QuestionnaireNext>
        <QuestionnaireSubmit>Сохранить</QuestionnaireSubmit>
      </QuestionnaireActions>
      <Toaster />
    </Questionnaire>
  );
}
