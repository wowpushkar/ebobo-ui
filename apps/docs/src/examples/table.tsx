import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ebobo/ui";

export default function Example() {
  return (
    <div className="max-w-lg rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Заказ</TableHead>
            <TableHead>Статус</TableHead>
            <TableHead className="text-right">Сумма</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>№ 1024</TableCell>
            <TableCell>В работе</TableCell>
            <TableCell className="text-right">12 000 ₽</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>№ 1025</TableCell>
            <TableCell>Выполнен</TableCell>
            <TableCell className="text-right">8 500 ₽</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
