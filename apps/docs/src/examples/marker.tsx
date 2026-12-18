import { Marker, MarkerContent } from "@ebobo/ui";

export default function Example() {
  return (
    <p className="max-w-sm text-sm">
      В отчёт вошли данные всех каналов.{" "}
      <Marker asChild>
        <a href={import.meta.env.BASE_URL + "meridian.html#analytics"}>
          <MarkerContent>Источники</MarkerContent>
        </a>
      </Marker>
    </p>
  );
}
