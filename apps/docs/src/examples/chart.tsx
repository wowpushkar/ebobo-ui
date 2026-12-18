import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@ebobo/ui";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

export default function Example() {
  return (
    <ChartContainer
      className="h-44 w-full max-w-md"
      config={{ orders: { label: "Заказы", color: "var(--chart-3)" } }}
    >
      <BarChart
        accessibilityLayer
        data={[
          { month: "Октябрь", orders: 83 },
          { month: "Ноябрь", orders: 105 },
          { month: "Декабрь", orders: 135 },
        ]}
      >
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="orders" fill="var(--color-orders)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
