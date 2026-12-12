import { colors, controlHeights, font, radii, spacing } from "@ebobo/tokens";
import { Button, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = { title: "Токены/Образцы", tags: ["!autodocs"] } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = {
  name: "Цвета",
  render: () => (
    <div className="grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
      {Object.keys(colors.light).map((token) => (
        <div key={token} className="overflow-hidden rounded-lg border bg-card text-card-foreground">
          <div className="h-10 border-b" style={{ background: `var(--${token})` }} />
          <code className="block p-2 text-xs">--{token}</code>
        </div>
      ))}
    </div>
  ),
};

export const Typography: Story = {
  name: "Типографика",
  render: () => (
    <div className="grid max-w-xl gap-4">
      <code className="text-xs">{font.family}</code>
      {Object.entries(font.size).map(([name, value]) => (
        <div key={name}><span className="block text-xs text-muted-foreground">{name} · {value}</span><p style={{ fontSize: value }}>Реестр заказов</p></div>
      ))}
    </div>
  ),
};

export const Layout: Story = {
  name: "Отступы и радиусы",
  render: () => (
    <div className="grid max-w-xl gap-5">
      <p className="text-sm">Шаг отступов — <code>{spacing}</code>. Базовый радиус — <code>{radii.base}</code>.</p>
      <div className="flex flex-wrap gap-3">
        {Object.entries(radii).filter(([token]) => token !== "base").map(([token, value]) => (
          <div key={token} className="grid size-16 place-content-center border bg-muted text-sm" style={{ borderRadius: value }}>{token}</div>
        ))}
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  name: "Высоты контролов",
  render: () => (
    <div className="grid max-w-xl gap-4">
      <div className="flex items-center gap-2"><Button size="xs">XS</Button><Button size="sm">S</Button><Button>M</Button><Button size="lg">L</Button></div>
      <Table>
        <TableHeader><TableRow><TableHead>Размер</TableHead><TableHead>Высота</TableHead></TableRow></TableHeader>
        <TableBody>{Object.entries(controlHeights).map(([size, value]) => <TableRow key={size}><TableCell>{size}</TableCell><TableCell>{value}</TableCell></TableRow>)}</TableBody>
      </Table>
    </div>
  ),
};
