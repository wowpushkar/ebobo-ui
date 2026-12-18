import { Toggle } from "@ebobo/ui";
import { Pin } from "@ebobo/ui/icons";

export default function Example() {
  return (
    <Toggle variant="outline" aria-label="Закрепить">
      <Pin />
      Закрепить
    </Toggle>
  );
}
