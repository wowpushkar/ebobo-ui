import { filled, normalize, title, type Entry } from "./icon-data.ts";

const translations: Record<string, string[]> = {
  поиск: ["search"], лупа: ["search"], дом: ["home", "house"], главная: ["home", "house"],
  сердце: ["heart", "favourite"], избранное: ["heart", "star", "favourite"], звезда: ["star"],
  колокольчик: ["bell"], уведомления: ["bell", "notification"], меню: ["menu"],
  настройки: ["settings", "adjustments"], пользователь: ["user"], профиль: ["user", "profile"],
  календарь: ["calendar"], время: ["clock", "time"], часы: ["clock", "watch"],
  почта: ["mail", "envelope"], письмо: ["mail"], чат: ["chat", "message"], телефон: ["phone"],
  корзина: ["trash", "cart", "basket"], удалить: ["trash", "delete"], добавить: ["plus", "add"],
  плюс: ["plus"], минус: ["minus"], крестик: ["x", "cancel"], закрыть: ["x", "close", "cancel"],
  галочка: ["check", "tick"], скачать: ["download"], загрузить: ["upload"], файл: ["file"],
  папка: ["folder"], ссылка: ["link"], замок: ["lock"], ключ: ["key"], глаз: ["eye"],
  карта: ["map", "card"], метка: ["pin", "location"], фильтр: ["filter"], камера: ["camera"],
  картинка: ["image", "photo"], стрелки: ["arrow", "chevron"], стрелка: ["arrow", "chevron"],
  вверх: ["up"], вниз: ["down"], влево: ["left"], вправо: ["right"],
};

export function ranker(query: string) {
  const exact = normalize(query);
  if (!exact) return () => 0;
  const alias = exact.replace(/^(lucide|icon)(?=.)/, "").replace(/(icon|freeicons)$/, "");
  const terms = query.toLowerCase().replace(/ё/g, "е").split(/[\s_-]+/).map(normalize).filter(Boolean);
  const variants = new Set([exact, ...(translations[exact] ?? [])]);
  if (terms.length > 1) variants.add(terms.map((t) => translations[t]?.[0] ?? t).join(""));
  return (icon: Entry) => {
    const label = normalize(title(icon));
    const name = normalize(icon.name);
    if (name === exact || label === exact) return 0;
    const base = filled(icon) ? label.slice(0, -6) : icon.pack === "hugeicons" ? label.replace(/01$/, "") : label;
    if (variants.has(base)) return 1;
    for (const word of variants) if (label.startsWith(word)) return 2;
    if (name.includes(exact)) return 3;
    for (const word of variants) if (label.includes(word)) return 3;
    if (alias && alias !== exact && icon.keywords.split(" ").includes(alias)) return 4;
    if (normalize(icon.category).includes(exact) || icon.keywords.includes(exact)) return 4;
    const text = label + " " + icon.keywords;
    return terms.every((t) => (translations[t] ?? [t]).some((word) => text.includes(word))) ? 5 : -1;
  };
}

// Keep a row intact when any one of its names or categories matches the filter.
export function matchComparisons(triples: Entry[][], category: string, query: string) {
  const score = ranker(query);
  const counts = new Map<string, number>();
  const ranked: { row: Entry[]; rank: number }[] = [];
  for (const row of triples) {
    const categories = new Set(row.map((entry) => entry.category));
    for (const name of categories) counts.set(name, (counts.get(name) ?? 0) + 1);
    if (category && !categories.has(category)) continue;
    const ranks = row.map(score).filter((rank) => rank >= 0);
    if (ranks.length) ranked.push({ row, rank: Math.min(...ranks) });
  }
  return {
    matches: ranked.sort((a, b) => a.rank - b.rank).map(({ row }) => row),
    categories: [...counts].sort(([a], [b]) => a.localeCompare(b, "ru")),
    solid: false,
  };
}
