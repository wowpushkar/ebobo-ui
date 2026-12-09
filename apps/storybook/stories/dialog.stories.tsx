import { Button, Dialog, TextField } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Компоненты/Dialog",
  component: Dialog,
  args: {
    open: false,
    onOpenChange: () => {},
    title: "Редактировать проект",
    okText: "Сохранить",
    cancelText: "Отмена",
    destroyOnHidden: true,
  },
  parameters: {
    docs: { description: { component: "Управляемое модальное окно. `onOpenChange(false)` сообщает о закрытии. При своём `onConfirm` решение о закрытии остаётся у вызывающего кода." } },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Редактирование",
  render: function DialogStory(args) {
    const [open, setOpen] = useState(args.open);
    const [name, setName] = useState("Атлас");
    const [draft, setDraft] = useState(name);
    const [error, setError] = useState(false);

    function showEditor() {
      setDraft(name);
      setError(false);
      setOpen(true);
    }

    function save() {
      if (!draft.trim()) {
        setError(true);
        return;
      }
      setName(draft.trim());
      setOpen(false);
    }

    return (
      <div className="story-stack">
        <div><Button onClick={showEditor}>Редактировать</Button></div>
        <span className="story-result" role="status">Проект «{name}»</span>
        <Dialog {...args} open={open} onOpenChange={setOpen} onConfirm={save}>
          <div className="story-stack">
            <p className="story-note">Новое название увидят участники проекта.</p>
            <TextField
              label="Название проекта"
              value={draft}
              onValueChange={setDraft}
              error={error && !draft.trim() ? "Введите название проекта" : undefined}
              onPressEnter={save}
              autoFocus
            />
          </div>
        </Dialog>
      </div>
    );
  },
};
