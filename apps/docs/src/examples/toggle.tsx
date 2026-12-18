import { Toggle } from "@ebobo/ui";
import { Pin } from "lucide-react";

export default function Example() {
  return (
    <Toggle variant="outline" aria-label="Закрепить">
      <Pin />
      Закрепить
    </Toggle>
  );
}
