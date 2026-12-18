import { Avatar, AvatarFallback } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>АК</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>МП</AvatarFallback>
      </Avatar>
    </div>
  );
}
