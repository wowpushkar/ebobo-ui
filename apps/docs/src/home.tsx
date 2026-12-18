import { useState } from "react";
import { Button, Checkbox, Label, Progress, Slider, Switch, useEboboTheme } from "@ebobo/ui";
import { ArrowRight, ArrowUpRight, Check, Copy, Download, RotateCcw } from "@ebobo/ui/icons";
import mark from "../../../assets/ebobo-ui-logo.svg?raw";
import { archive, install, repo, version } from "./access";
import { swatches, defaults, type Appearance } from "./appearance";
import { components } from "./catalog";
import { href } from "./links";
import { useCopy } from "./ui";
import "./home.css";

const paints = [
  ["Лайм", "#c4fc55"], ["Лаванда", "#b8a4ff"], ["Мандарин", "#ff864d"], ["Небо", "#77ceff"],
];
const face = mark.slice(mark.indexOf("<path"), mark.lastIndexOf("</svg>"));

function poster(color: string, count: number) {
  const offset = (count - 1) * 13;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 600 400">
    <title>Ebobo UI</title>
    <defs>
      <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="8" r=".84" fill="#121212" opacity=".26"/>
      </pattern>
      <path id="spark" d="M0 -21 Q1 -1 16 0 Q1 1 0 21 Q-1 1 -16 0 Q-1 -1 0 -21"/>
      <path id="tile" d="M-122 -78 H122 Q156 -78 156 -44 V44 Q156 78 122 78 H-122 Q-156 78 -156 44 V-44 Q-156 -78 -122 -78Z"/>
    </defs>
    <rect width="600" height="400" fill="${color}"/>
    <rect width="600" height="400" fill="url(#grid)"/>
    <g fill="#111">
      <use href="#spark" transform="translate(95 145) scale(1.3)"/>
      <use href="#spark" transform="translate(121 121) scale(.5)"/>
      <use href="#spark" transform="translate(529 258) scale(1.1)"/>
      <use href="#spark" transform="translate(549 235) scale(.45)"/>
      <path d="M437 66l8 -27m5 34 21 -20m-11 34 23 -6" stroke="#111" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(298 ${202 - offset / 2}) rotate(-18) skewX(12)">
      <use href="#tile" y="${offset + 7}" fill="#101010"/>
      ${Array.from({ length: count }, (_, n) =>
        `<use href="#tile" y="${(count - 1 - n) * 13}" fill="${n === count - 1 ? '#fff' : n % 2 ? color : '#fff'}" stroke="#101010" stroke-width="4"/>`
      ).join("")}
      <g transform="scale(.322) translate(-766 -520)">${face}</g>
    </g>
  </svg>`;
}

function Artwork() {
  const [color, paint] = useState(paints[0][1]);
  const [layers, stack] = useState(6);
  const svg = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(poster(color, layers));
  return (
    <figure className="poster">
      <img alt="Стопка карточек с улыбающимся логотипом Ebobo UI" src={svg} width="600" height="400" />
      <figcaption>
        <div className="palette" role="group" aria-label="Цвет иллюстрации">
          {paints.map(([name, value]) => (
            <button type="button" key={value} title={name} aria-label={name}
              aria-pressed={value === color} style={{ background: value }} onClick={() => paint(value)} />
          ))}
        </div>
        <span className="poster-label">Слои</span>
        <Slider value={[layers]} aria-label="Число слоёв" onValueChange={([v]) => stack(v)} min={1} max={10} />
        <output>{layers}</output>
        <Button size="sm" variant="outline" asChild>
          <a href={svg} download="ebobo-ui.svg" aria-label="Скачать иллюстрацию в SVG"><Download /> SVG</a>
        </Button>
      </figcaption>
    </figure>
  );
}

function ThemeSample({ appearance }: { appearance: Appearance }) {
  const { update, settings } = appearance;
  const dark = useEboboTheme() === "dark";
  return (
    <article>
      <h3>Внешний вид <Button size="icon-sm" variant="ghost" aria-label="Сбросить настройки" onClick={() => update(defaults)}><RotateCcw /></Button></h3>
      <div className="palette my-5" role="group" aria-label="Акцент интерфейса">
        {swatches.map(([name, value]) => (
          <button key={name} style={{ background: value ?? "var(--foreground)" }} title={name}
            aria-label={name} aria-pressed={settings.accent === value} onClick={() => update({ accent: value })} />
        ))}
      </div>
      <Label className="justify-between py-2">Тёмная тема
        <Switch checked={dark} onCheckedChange={(v) => update({theme: v ? "dark" : "light"})} />
      </Label>
      <Label className="justify-between py-2">Компактный режим
        <Switch checked={settings.density === "compact"} onCheckedChange={(v) => update({density: v ? "compact" : "comfortable"})} />
      </Label>
      <Button className="mt-auto w-full" asChild><a href={href("/docs/theming")}>Код темы <ArrowRight /></a></Button>
    </article>
  );
}

function Tasks() {
  const [done, set] = useState([true, true, false]);
  const count = done.filter(Boolean).length;
  return (
    <article>
      <h3>Запуск проекта <span>{count} из 3</span></h3>
      <Progress value={count * 100 / 3} className="mt-4 mb-5" aria-label="Готовность проекта" />
      {["Установить пакет", "Настроить тему", "Подключить MCP"].map((item, i) => (
        <Label key={item} className="py-2">
          <Checkbox checked={done[i]} onCheckedChange={v => set(done.map((old,j) => i === j ? v === true : old))} />
          <span className={done[i] ? "text-muted-foreground line-through" : ""}>{item}</span>
        </Label>
      ))}
      <a className="demo-link" href={href("/docs/components/checkbox")}>Пример Checkbox <ArrowRight size={15} /></a>
    </article>
  );
}

function Sales() {
  const [month, toggle] = useState(false);
  const values = month ? [25,31,42,45,38,43,59,48,54,34,46,74,67,83,75,97] : [16,34,22,42,24,46,58,45,28,54,72,48,56,85,69,93];
  return (
    <article>
      <h3>Выручка
        <Button size="xs" variant="secondary" onClick={() => toggle(!month)}>{month ? "30 дней" : "7 дней"} <RotateCcw /></Button>
      </h3>
      <strong className="sales-number">{month ? "2 846 790" : "692 180"} ₽</strong>
      <div className="sales-chart" aria-hidden>{values.map((height, i) => <i key={i} style={{height: height + "%"}} />)}</div>
      <a className="demo-link" href={href("/meridian.html")} target="_blank" rel="noopener">Открыть «Меридиан» <ArrowUpRight size={15} /></a>
    </article>
  );
}

export function Home({ appearance }: { appearance: Appearance }) {
  const { copy, copied, error } = useCopy();
  return (
    <main id="main" className="landing">
      <section className="intro">
        <div>
          <div className="release-line"><i /> React 19 <span>/</span> v{version} <span>/</span> <a href={href("/LICENSE.txt")}>MIT</a></div>
          <h1>Ebobo UI</h1>
          <p>Открытая дизайн-система для React. <br />{components.length} компонентов и примеров, темы, иконки и&nbsp;MCP для работы с&nbsp;ИИ.</p>
          <div className="intro-actions">
            <Button asChild size="lg"><a href={href("/docs/components")}>Компоненты <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline"><a href={href("/docs/installation")}>Установка</a></Button>
            <Button asChild size="lg" variant="ghost"><a href={href("/docs/mcp")}>MCP <ArrowUpRight /></a></Button>
          </div>
          {import.meta.env.VITE_NPM_LIVE === "true" ?
          <button className="install-line" onClick={() => copy(install)} aria-label="Скопировать команду установки">
            <span>$</span> {install} {copied ? <Check /> : <Copy />}
          </button> :
          <a className="install-line" download href={href("/" + archive)}><Download /> {archive}</a>}
          <span className="text-xs" role="status">{copied && "Скопировано"}{error && "Выдели и скопируй команду вручную"}</span>
        </div>
        <Artwork />
      </section>
      <section className="live">
        <div className="live-title"><h2>Компоненты в деле</h2><a href={href("/docs/components")}>Весь каталог <ArrowRight size={16}/></a></div>
        <div className="samples"><ThemeSample appearance={appearance} /><Tasks /><Sales /></div>
      </section>
      <footer>
        <div>
          <h2>Для любых проектов</h2>
          <p>Я <a href="https://denpushkar.ru/">Денис Пушкарь</a>, дизайнер и вайбкодер. Я сделал Ebobo UI, чтобы каждый мог бесплатно собирать интерфейсы, менять компоненты и использовать их в личных и коммерческих проектах.</p>
        </div>
        <div className="footer-links">
          <a href={repo}>GitHub <ArrowUpRight size={16}/></a>
          <a href={href("/LICENSE.txt")}>Лицензия MIT <ArrowUpRight size={16}/></a>
          <a href={href("/docs/mcp")}>Подключить MCP <ArrowRight size={16}/></a>
        </div>
      </footer>
    </main>
  );
}
