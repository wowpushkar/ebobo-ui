import test from "node:test"
import assert from "node:assert/strict"
import {palette, background, toLch, fromLch, schemes} from "./palette.mjs"

test('sRGB anchors round trip including neutral and extreme values',()=>{
  for (const hex of ['#ffffff','#000000','#ff0000','#00ff00','#0000ff','#7f7f7f','#c8ecff','#ff8800']) {
    assert.equal(fromLch(...toLch(hex)),hex)
  }
})
test('every harmony is reproducible and respects pins, locks and the sRGB gamut',()=>{
  for(const scheme of Object.keys(schemes)) for(const pin of [0,1,2,3])
  for(const anchor of ['#c8ecff','#000000','#ffffff','#ff00ff','#00ff00','#ffc733'])
  for(const spread of [10,60,110]) for(const saturation of [0,55,100]) for(const light of [25,84,97]) {
    const locked=(pin+2)%4
    const input={scheme,anchor,pin,spread,saturation,light,fixed:{[locked]:'#231924'}}
    const result=palette(input)
    assert.equal(result[pin],anchor)
    assert.equal(result[locked],'#231924')
    assert.deepEqual(result,palette(input))
    for (const c of [...result,...Object.values(background(result))]) assert.match(c,/^#[0-9a-f]{6}$/)
  }
})

import { initial, paint, randomize, darkStop } from "./palette.mjs"

test('random palettes keep manual locks, allow locking the anchor, and stay readable', () => {
  let index = 0
  const rng = () => ((index++ * 151) % 521) / 521
  const variants = new Set()
  for (let i=0; i<521; i++) {
    const next = randomize(initial, rng)
    const colors = palette(next)
    variants.add(next.scheme)
    assert.notEqual(next.anchor,initial.anchor)
    assert.ok([...colors, ...Object.values(background(colors))].every(c => !darkStop(c)))
    const fixed = {0: "#555555", 3: "#fcfcfc"}
    const locked = randomize({...next, fixed}, rng)
    assert.equal(palette(locked)[0], fixed[0])
    assert.equal(palette(locked)[3], fixed[3])
  }
  assert.equal(variants.size,4)
})

test('random colors preserve layout, motion and optional manual background', () => {
  const source = {speed:1.75, intensity:47, hover:"shade", base:{start:"#cc5511",angle:32,stop:87}, peach:{size:88,x:78,y:89}}
  const settings = randomize({...initial,autoBase:false},()=>0.5)
  const painted = paint(source, settings)
  assert.deepEqual(painted.base,source.base)
  assert.deepEqual(painted.peach,{...source.peach,color:palette(settings)[3]})
  for(const key of ["speed","intensity","hover"]) assert.equal(painted[key],source[key])
  const auto = paint(source, {...settings,autoBase:true})
  assert.equal(auto.base.angle,32)
  assert.equal(auto.base.stop,87)
  assert.notEqual(auto.base.start,source.base.start)
})
