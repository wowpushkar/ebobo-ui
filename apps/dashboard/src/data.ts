export const snapshotDate = "2026-12-10";
export const statuses = {
  done: { label: "Выполнен", plural: "Выполнены" },
  progress: { label: "В работе", plural: "В работе" },
  fresh: { label: "Новый", plural: "Новые" },
  canceled: { label: "Отменён", plural: "Отменены" },
} as const;
export type Status = keyof typeof statuses;
export const statusKeys: Status[] = ["done", "progress", "fresh", "canceled"];
export const channels = ["Интернет-магазин", "Маркетплейс", "Розница", "Партнёры"] as const;
export type Channel = (typeof channels)[number];

export type Order = {
  id: number;
  customer: string;
  channel: Channel;
  status: Status;
  amount: number;
  date: string;
  note?: string;
};

export type Range = readonly [string, string];

const dayMs = 86_400_000;
const parseDate = (date: string) => Date.parse(date + "T00:00:00Z");
export const shiftDate = (date: string, days: number) => (
  new Date(parseDate(date) + days * dayMs).toISOString().slice(0, 10)
);
export const daysInRange = ([from, to]: Range) => Math.round((parseDate(to) - parseDate(from)) / dayMs) + 1;
export const rangeFor = (days: number, lastDay = snapshotDate): Range => [shiftDate(lastDay, 1 - days), lastDay];
export const previousRange = (range: Range) => rangeFor(daysInRange(range), shiftDate(range[0], -1));
export const inRange = (order: Order, [from, to]: Range) => order.date >= from && order.date <= to;
export const fullRange = rangeFor(90);
export const datePresets = [
  { label: "Последние 7 дней", value: rangeFor(7) },
  { label: "Последние 30 дней", value: rangeFor(30) },
  { label: "Последние 60 дней", value: rangeFor(60) },
  { label: "Весь период", value: fullRange },
];

export function normalizeRange(range: readonly [string | null, string | null] | null): Range {
  return range?.[0] && range[1] ? [range[0], range[1]] : fullRange;
}

const dateLabel = new Intl.DateTimeFormat("ru", { day: "numeric", month: "short", timeZone: "UTC" });
const monthYear = new Intl.DateTimeFormat("ru", { month: "long", year: "numeric", timeZone: "UTC" });
const numberLabel = new Intl.NumberFormat("ru");
export const shortDate = (value: string) => dateLabel.format(parseDate(value)).replace(/\.$/, "");
export function monthLabel(value: string) {
  const label = monthYear.format(parseDate(value));
  return label[0].toLocaleUpperCase("ru") + label.slice(1);
}
export const money = (value: number) => numberLabel.format(Math.round(value)) + " ₽";
export const countLabel = (value: number) => numberLabel.format(value);
export const orderCode = (id: number) => "MR-" + id;

const customers = [
  "Анна Морозова", "Дмитрий Волков", "София Орлова", "Алексей Петров", "Мария Соколова",
  "Илья Ковалёв", "Елена Смирнова", "Никита Беляев", "Олег Новиков", "Полина Зайцева",
  "Арина Павлова", "Марк Фёдоров", "Юлия Лебедева", "Ева Романова", "Иван Кузнецов",
  "Алиса Иванова", "Вера Мельник", "Павел Назаров", "Яна Воронцова", "Степан Титов",
];
const distribution: Status[] = ["done", "done", "progress", "done", "fresh", "done", "progress", "done", "canceled", "done", "progress"];
let nextOrderId = 1000;

export const initialOrders: Order[] = Array.from({ length: 90 }, (_, day) => {
  const date = shiftDate(fullRange[0], day);
  const volume = 2 + (day * 7 % 4) + (day >= 60 ? 1 : 0);

  return Array.from({ length: volume }, (_, index) => {
    const seed = day * 19 + index * 13;

    return {
      id: ++nextOrderId,
      customer: customers[seed % customers.length],
      channel: channels[(day + index * 3) % channels.length],
      status: distribution[(day + index * 3) % distribution.length],
      amount: 1250 + (seed * 67 % 885) * 10,
      date,
    };
  });
}).flat().reverse();

export function summarize(orders: readonly Order[]) {
  const valid = orders.filter(({ status }) => status !== "canceled");
  const revenue = valid.reduce((total, { amount }) => total + amount, 0);
  const completed = orders.filter(({ status }) => status === "done").length;

  return {
    revenue,
    orders: orders.length,
    average: valid.length ? Math.round(revenue / valid.length) : 0,
    completion: orders.length ? completed / orders.length * 100 : 0,
  };
}

export function series(orders: readonly Order[], range: Range) {
  const days = daysInRange(range);
  const columns = Math.min(days, 12);

  return Array.from({ length: columns }, (_, index) => {
    const first = Math.floor(index * days / columns);
    const last = Math.floor((index + 1) * days / columns) - 1;
    const period = [shiftDate(range[0], first), shiftDate(range[0], last)] as const;
    return { period, ...summarize(orders.filter((order) => inRange(order, period))) };
  });
}

export function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export function readStore<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) as T : fallback;
  } catch {
    return fallback;
  }
}

export function writeStore<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep the dashboard usable when browser storage is disabled.
  }
}
