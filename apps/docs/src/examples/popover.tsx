import { Button, Checkbox, Label, Popover, PopoverContent, PopoverTrigger } from "@ebobo/ui";

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Каналы</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3">
        <Label>
          <Checkbox defaultChecked />
          Розница
        </Label>
        <Label>
          <Checkbox />
          Партнёры
        </Label>
      </PopoverContent>
    </Popover>
  );
}
