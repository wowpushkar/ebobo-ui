import { Skeleton } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="flex items-center gap-3" aria-label="Загрузка профиля" role="status">
      <Skeleton className="size-10 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}
