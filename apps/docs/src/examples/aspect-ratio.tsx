import { AspectRatio } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="w-56">
      <AspectRatio ratio={16 / 9}>
        <div className="grid size-full place-items-center rounded-lg border bg-muted text-sm">
          16:9
        </div>
      </AspectRatio>
    </div>
  );
}
