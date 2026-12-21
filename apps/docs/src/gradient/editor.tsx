import React, { useRef, useState } from "react"
import { Button, Badge, Switch, EboboProvider, meshPalette, type MeshSettings } from "@ebobo/ui"
import { Check, Sun, Moon, Copy, CodeXml, X, RotateCcw, TriangleAlert, Shuffle, Undo } from "@ebobo/ui/icons"
import { meshImage, meshSpots, defaultMesh, normalizeMesh } from "@ebobo/tokens"
import { LockKeyhole, LockKeyholeOpen, Download } from "lucide-react"
import logo from "../../../../assets/ebobo-ui-logo-compact.svg?raw"
import "@ebobo/ui/styles.css"
import "./style.css"

const { schemes, darkStop, toLch, fromLch, paint, randomize, initial } = meshPalette
type State = meshPalette.Settings & { mesh?: MeshSettings }
type Delta = Partial<State>
type Scale = "light" | "saturation" | "spread"
type Drag = { i: number; r: DOMRect; x: number; y: number; pt: { x: number; y: number }; moved: boolean }
type Props = { home: string; original?: MeshSettings; onApply?: (mesh?: MeshSettings) => boolean }

const presets = ["#c8ecff","#b298fb","#ff9f95","#ffbe42","#9ce769","#43dfc1","#4471ff","#343444"]
const labels = {
  pair: "Две пары противоположных цветов. Разброс задаёт угол между парами.",
  nearby: "Оттенки по обе стороны от опорного цвета. Малый разброс смягчает переходы.",
  split: "Два оттенка вокруг противоположного цвета и один рядом с опорным.",
  mono: "Один цветовой тон. Меняются только светлота и насыщенность.",
}
const points = (mesh?: MeshSettings) => meshSpots.map(key => ({ ...defaultMesh[key], ...mesh?.[key] }))

function Range({ label, k, min, max, unit = "%", s, update, disabled = false }: {
  label: string; k: Scale; min: number; max: number; unit?: string; s: State;
  update: (delta: Delta, key: string) => void; disabled?: boolean
}) {
  const [,,hue] = toLch(s.anchor)
  const track = Array.from({length:15}, (_,i) => {
    const x = i / 14
    if (k === "spread") return fromLch(.8, .135, hue + min + (max-min)*x)
    if (k === "light") return fromLch(.34+.63*x, .11, hue)
    return fromLch(.77, x*.24, hue)
  })
  return <label className="scale" data-disabled={disabled}>
    <span>{label}</span><output>{disabled ? "—" : s[k]+unit}</output>
    <input type="range" min={min} max={max} aria-label={label} disabled={disabled} value={s[k]}
      style={{background:"linear-gradient(90deg,"+track.join(",")+")"}}
      onChange={event => update({[k]:Number(event.target.value)}, k)}
    />
  </label>
}

export function GradientEditor({ home, original, onApply }: Props) {
  const [base] = useState<State>(() => ({ ...initial, mesh: original, anchor: original?.sky?.color ?? initial.anchor }))
  const [s, set] = useState(base)
  const [history, push] = useState<State[]>([])
  const [night, toggle] = useState(false)
  const [before, compare] = useState(false)
  const [draft, setDraft] = useState<string | null>(null)
  const [code, format] = useState("CSS")
  const [tip, message] = useState("")
  const [saved, save] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const box = useRef<HTMLTextAreaElement>(null)
  const drag = useRef<Drag | null>(null)
  const last = useRef({ key: "", time: 0 })
  const timer = useRef<number | undefined>(undefined)
  const mesh = s.mesh
  const colors = points(mesh).map(p => p.color)
  const bg = { ...defaultMesh.base, ...mesh?.base }
  const grayscale = toLch(s.anchor)[1] < .0001
  const locked = Object.keys(s.fixed).length
  const lowContrast = [...colors, bg.start, bg.pink, bg.end].some(darkStop)
  const css = meshImage(mesh)
  const formatted = code === "CSS"
    ? ".gradient {\n  background-image:\n    " + css.replaceAll("), radial-gradient", "),\n    radial-gradient").replace("), linear-gradient", "),\n    linear-gradient") + ";\n}"
    : '<EboboProvider theme="vanilla-pizda" mesh={' + JSON.stringify(mesh ?? {}, null, 2) + '}>\n  <Button>Сохранить</Button>\n</EboboProvider>'
  function show(text: string) {
    message(text)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => message(""), 3000)
  }
  function commit(next: State, key = "") {
    const time = Date.now()
    if (!key || last.current.key !== key || time-last.current.time > 550) push(h => [...h.slice(-49), s])
    last.current = {key, time}
    set(next)
    compare(false)
    save(false)
  }
  function update(delta: Delta, key = "") {
    const next = { ...s, ...delta }
    if (delta.anchor && s.fixed[s.pin]) next.fixed = { ...s.fixed, [s.pin]: delta.anchor }
    commit({ ...next, mesh: paint(mesh, next) }, key)
  }
  function shuffle() {
    const next = randomize(s)
    setDraft(null)
    commit({ ...next, mesh: paint(mesh, next) })
  }
  function undo() {
    if (!history.length) return
    set(history[history.length-1])
    push(history.slice(0,-1))
    setDraft(null)
    last.current = {key: "", time: 0}
    compare(false)
    save(false)
  }
  function select(i: number) {
    if (s.pin === i) return
    setDraft(null)
    commit({ ...s, pin: i, anchor: colors[i] })
  }
  function lock(i: number) {
    const fixed = { ...s.fixed }
    if (fixed[i]) delete fixed[i]
    else fixed[i] = colors[i]
    commit({ ...s, fixed })
  }
  function move(i: number, x: number, y: number) {
    const key = meshSpots[i]
    commit({ ...s, mesh: normalizeMesh({ ...mesh, [key]: { ...mesh?.[key], x, y } }) }, "drag"+i)
  }
  async function copy() {
    try { await navigator.clipboard.writeText(formatted); show("Код скопирован") }
    catch { box.current?.focus(); box.current?.select(); show("Код выделен. Нажми ⌘C или Ctrl+C") }
  }
  function download() {
    const link = document.createElement("a")
    link.href = URL.createObjectURL(new Blob([formatted], { type:"text/plain;charset=utf-8" }))
    link.download = "ebobo-gradient." + (code === "CSS" ? "css" : "tsx")
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  return <>
    <header className="top">
      <a className="brand" href={home}><div className="face" dangerouslySetInnerHTML={{__html:logo}}/>Ebobo UI</a>
      <span className="divider"/><a className="crumb" href={home+"docs/theming/"}>Темизация</a>
      <div className="actions">
        <Button size="sm" variant="outline" onClick={()=>{compare(false);dialog.current?.showModal()}}><CodeXml/>Код</Button>
        {onApply && <Button size="sm" onClick={()=>{
          compare(false)
          if (!onApply(mesh)) show("Браузер не сохранил тему. Скопируй настройки через «Код».")
        }}><Check/>Применить<span>к теме</span></Button>}
      </div>
    </header>
    <main>
      <div className="intro">
        <div><h1>Генератор градиентов</h1>
          <p>Выбери опорный цвет или сгенерируй новую палитру.</p>
        </div>
        <div className="actions">
          <Button size="icon" variant="ghost" title="Отменить действие" aria-label="Отменить действие" disabled={!history.length} onClick={undo}><Undo/></Button>
          <Button size="icon" variant="ghost" title="Сбросить настройки" aria-label="Сбросить настройки" onClick={()=>{commit(base);setDraft(null)}}><RotateCcw/></Button>
          <Button onClick={shuffle} disabled={locked === 4}><Shuffle/>Случайный градиент</Button>
        </div>
      </div>
     <div className="layout"><div className="visual">
       <div className="surface" aria-label="Редактор градиента" style={{backgroundImage:before?meshImage(original):css}}>
         {points(before?original:mesh).map((pt,i)=>
           <button key={i} className="dot" data-pin={!before&&i===s.pin} disabled={before}
             style={{left:"clamp(24px, "+pt.x+"%, 100% - 24px)",top:"clamp(24px, "+pt.y+"%, 100% - 24px)"}}
             title={"Точка "+(i+1)+" · "+pt.x+"%, "+pt.y+"%"} aria-label={"Точка "+(i+1)} aria-pressed={!before&&i===s.pin}
             onPointerDown={e=>{const r=e.currentTarget.parentElement!.getBoundingClientRect();drag.current={i,r,x:e.clientX,y:e.clientY,pt,moved:false};e.currentTarget.setPointerCapture(e.pointerId)}}
             onPointerMove={e=>{const d=drag.current;if(!d||d.i!==i||!e.currentTarget.hasPointerCapture(e.pointerId))return
                const dx=e.clientX-d.x,dy=e.clientY-d.y
                if(!d.moved&&Math.hypot(dx,dy)<4)return
                d.moved=true
                const y0=dy===0?d.pt.y:Math.min(d.pt.y,100)
                move(i,d.pt.x+100*dx/d.r.width,y0+100*dy/d.r.height)}}
             onPointerCancel={()=>drag.current=null}
             onClick={e=>{if(!e.detail||!drag.current?.moved)select(i);drag.current=null}}
             onKeyDown={e=>{const by=e.shiftKey?10:1;const vec: number[] | undefined = ( {ArrowUp:[0,-by],ArrowDown:[0,by],ArrowRight:[by,0],ArrowLeft:[-by,0]} as Record<string,number[]>)[e.key];if(vec){e.preventDefault();move(i,pt.x+vec[0],pt.y+vec[1])}}}
           >{i+1}</button>)}
         <button className="original" aria-pressed={before} onClick={()=>compare(!before)}>{before?"К подбору":"Исходный градиент"}</button>
       </div>
       <div className="swatches">
         {colors.map((color,i)=><div className="swatch" key={i} data-pin={s.pin===i}>
           <button className="pick" aria-pressed={s.pin===i} aria-label={"Опорный цвет "+(i+1)} onClick={()=>select(i)}>
             <i style={{background:color}}/>{color.toUpperCase()}</button>
           <button className="pin-lock" aria-pressed={!!s.fixed[i]} title={(s.fixed[i]?"Открепить":"Закрепить")+" цвет "+(i+1)} aria-label={(s.fixed[i]?"Открепить":"Закрепить")+" цвет "+(i+1)} onClick={()=>lock(i)}>{s.fixed[i]?<LockKeyhole size={15}/>:<LockKeyholeOpen size={15}/>}</button>
         </div>)}
       </div>
       <p className="hint">{locked === 4 ? "Открепи хотя бы один цвет, чтобы сгенерировать новую палитру." : "Перетаскивай точки на градиенте. Замок сохраняет цвет при случайной генерации."}</p>
       <EboboProvider scoped theme={{name:"vanilla-pizda",mode:night?"dark":"light"}} mesh={before?original:mesh}>
         <div className="samples">
          <div className="line"><strong>В интерфейсе</strong><div className="seg">
           <button aria-pressed={!night} aria-label="Светлый фон" onClick={()=>toggle(false)}><Sun size={15}/></button>
           <button aria-pressed={night} aria-label="Тёмный фон" onClick={()=>toggle(true)}><Moon size={15}/></button></div></div>
          <div className="examples"><Button onClick={()=>save(!saved)}><Check/>{saved?"Сохранено":"Сохранить"}</Button><Badge>В работе</Badge><Switch defaultChecked aria-label="Пример переключателя"/></div>
         </div>
       </EboboProvider>
       {lowContrast&&!before&&<p className="warn"><TriangleAlert size={16}/> Среди цветов есть тёмные. Проверь читаемость чёрного текста на градиенте.</p>}
     </div>
     <aside>
       <div className="line"><strong>Опорный цвет</strong><span>Точка {s.pin+1}</span></div>
       <div className="hex">
        <label style={{background:s.anchor}} title="Открыть палитру"><input aria-label="Опорный цвет" type="color" value={s.anchor} onChange={e=>{update({anchor:e.target.value},"base");setDraft(null)}}/></label>
        <input aria-label="Опорный HEX" spellCheck={false} aria-invalid={draft!==null&&!/^#?[\da-f]{6}$/i.test(draft)} value={draft??s.anchor.toUpperCase()} maxLength={7}
          onBlur={()=>{if(draft!==null&&!/^#?[\da-f]{6}$/i.test(draft))show("Введите 6 цифр HEX");setDraft(null)}}
          onKeyDown={e=>{if(e.key==="Enter")e.currentTarget.blur(); if(e.key==="Escape")setDraft(null)}}
          onChange={e=>{const str=e.target.value;setDraft(str);if(/^#?[\da-f]{6}$/i.test(str))update({anchor:"#"+str.replace("#","").toLowerCase()},"hex")}}/>
        <span>HEX</span>
       </div>
       <div className="seeds">{presets.map(color=><button key={color} title={color.toUpperCase()} style={{background:color}} aria-label={color.toUpperCase()} aria-pressed={s.anchor===color} onClick={()=>{setDraft(null);update({anchor:color})}}/>)}</div>
       <div className="rule"/>
       <strong>Цветовая схема</strong>
       <div className="schemes">{(Object.keys(schemes) as State["scheme"][]).map(k=>
         <button key={k} aria-pressed={s.scheme===k} onClick={()=>update({scheme:k})}>
         <i style={{backgroundImage:meshImage(paint(mesh,{...s,scheme:k}))}}/>{schemes[k][0]}</button>)}</div>
       <p className="small">{grayscale?"У серого нет цветового тона. Выбери цветной образец, чтобы менять оттенки.":labels[s.scheme]}</p>
       <Range label="Разброс оттенков" k="spread" unit="°" s={s} min={10} max={110} update={update} disabled={grayscale||s.scheme==="mono"}/>
       <Range label="Светлота" k="light" s={s} min={25} max={97} update={update}/>
       <Range label="Насыщенность" k="saturation" s={s} min={0} max={100} update={update} disabled={grayscale}/>
       <div className="rule"/>
       <div className="line"><label htmlFor="auto">Подбирать фон</label><Switch id="auto" checked={s.autoBase} onCheckedChange={autoBase=>autoBase ? update({autoBase}) : commit({...s,autoBase})}/></div>
       <div className="bases">{(["start","pink","end"] as const).map(k=><span key={k}><i style={{background:bg[k]}}/>{(bg[k]).toUpperCase()}</span>)}</div>
     </aside></div>
   </main>
   <dialog ref={dialog} aria-label="Код градиента">
     <div className="line"><strong>Код градиента</strong><Button size="icon-sm" variant="ghost" aria-label="Закрыть" onClick={()=>dialog.current?.close()}><X/></Button></div>
     <div className="seg">{["CSS","EboboProvider"].map(k=><button key={k} aria-pressed={code===k} onClick={()=>format(k)}>{k}</button>)}</div>
     <textarea ref={box} readOnly aria-label="Код" value={formatted} spellCheck={false}/>
     <div className="actions"><Button variant="outline" onClick={download}><Download/>Скачать</Button><Button onClick={copy}><Copy/>Скопировать</Button></div>
     {tip&&<small role="status">{tip}</small>}
   </dialog>
   {tip&&<div role="status" className="toast">{tip}</div>}
 </>
}
