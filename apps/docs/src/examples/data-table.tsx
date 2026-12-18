import { useState } from "react";
import { ArrowDown, ArrowUp } from "@ebobo/ui/icons";
import {
  Button,
  Checkbox,
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ebobo/ui";

const orders = [
  { id: 1024, customer: "Алекс Ким", amount: 12_000 },
  { id: 1025, customer: "Мария Соколова", amount: 8_500 },
  { id: 1026, customer: "Даниил Орлов", amount: 4_900 },
  { id: 1027, customer: "Ольга Волкова", amount: 16_200 },
  { id: 1028, customer: "Анна Белова", amount: 7_000 },
  { id: 1029, customer: "Максим Попов", amount: 9_550 },
];
const size = 3;
const money = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export default function Example() {
  const [query, setQuery] = useState("");
  const [ascending, setAscending] = useState(true);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const filter = query.trim().toLocaleLowerCase("ru");
  const rows = orders
    .filter(
      ({ id, customer }) =>
        customer.toLocaleLowerCase("ru").includes(filter) || String(id).includes(filter),
    )
    .sort((a, b) => (ascending ? a.amount - b.amount : b.amount - a.amount));
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const visible = rows.slice(page * size, (page + 1) * size);

  return (
    <section className="grid max-w-xl gap-3">
      <Input
        aria-label="Поиск по заказам"
        placeholder="Клиент или №"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setPage(0);
        }}
      />
      <div className="rounded-lg border">
        <Table aria-label="Заказы">
          <TableHeader>
            <TableRow>
              <TableHead className="w-9">
                <span className="sr-only">Выбор</span>
              </TableHead>
              <TableHead>Заказ</TableHead>
              <TableHead>Клиент</TableHead>
              <TableHead
                className="text-right"
                aria-sort={ascending ? "ascending" : "descending"}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setAscending(!ascending);
                    setPage(0);
                  }}
                >
                  Сумма {ascending ? <ArrowUp /> : <ArrowDown />}
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map(({ id, customer, amount }) => (
              <TableRow key={id} data-state={selected.includes(id) ? "selected" : undefined}>
                <TableCell>
                  <Checkbox
                    aria-label={`Выбрать заказ ${id}`}
                    checked={selected.includes(id)}
                    onCheckedChange={(checked) =>
                      setSelected((current) =>
                        checked === true
                          ? [...current, id]
                          : current.filter((value) => value !== id),
                      )
                    }
                  />
                </TableCell>
                <TableCell>№ {id}</TableCell>
                <TableCell>{customer}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {money.format(amount)}
                </TableCell>
              </TableRow>
            ))}
            {!visible.length && (
              <TableRow>
                <TableCell colSpan={4}>Заказы не найдены</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span aria-live="polite">Выбрано: {selected.length}</span>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            Назад
          </Button>
          <span aria-label="Страница">
            {page + 1} / {pages}
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={page + 1 >= pages}
            onClick={() => setPage(page + 1)}
          >
            Вперёд
          </Button>
        </div>
      </div>
    </section>
  );
}
