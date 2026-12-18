import { Button, Toaster } from "@ebobo/ui";
import { toast } from "sonner";

export default function Example() {
  return (
    <>
      <Button onClick={() => toast.success("Отчёт скачан")}>Показать уведомление</Button>
      <Toaster position="bottom-left" />
    </>
  );
}
