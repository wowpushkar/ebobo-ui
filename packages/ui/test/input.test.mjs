import test from "node:test"
import assert from "node:assert/strict"
import { createElement as h } from "react"
import { renderToStaticMarkup as render } from "react-dom/server"
import { Input, InputGroupInput } from "@ebobo/ui"
import { phoneRU } from "../dist/lib/phone.js"

test("password visibility is opt-out, masked initially and linked to its own input", () => {
  for (const Field of [Input, InputGroupInput]) {
    const html = render(h(Field, { type: "password", id: "secret", name: "password", autoComplete: "current-password" }))
    assert.match(html, /<input [^>]*type="password"/)
    assert.match(html, /autocomplete="current-password"/i)
    assert.match(html, /<button type="button" aria-label="Показать пароль" aria-controls="secret"/)
    assert.match(html, /<svg [^>]*aria-hidden="true"/)
    assert.doesNotMatch(html, /passwordToggle|<input [^>]*type="text"/)
    const disabled = render(h(Field, { type: "password", disabled: true }))
    assert.match(disabled, /<button [^>]*disabled/)
    assert.ok(disabled.includes('aria-controls="' + disabled.match(/<input [^>]*id="([^"]+)"/)[1] + '"'))
    assert.doesNotMatch(render(h(Field, { type: "password", passwordToggle: false })), /<button|passwordToggle/)
    assert.doesNotMatch(render(h(Field, { type: "text" })), /<button|password-input/)
  }
})

test("Input forwards the native type, name and autocomplete, and the mask is opt-in", () => {
  for (const type of ["email", "text", "password", "search", "number", "date", "file", "tel", "url"]) {
    const html = render(h(Input, { type, name: type, autoComplete: type === "email" ? "email" : undefined }))
    assert.ok(html.includes('type="' + type + '"'))
    assert.ok(html.includes('name="' + type + '"'))
    if (type === "email") assert.match(html, /autocomplete="email"/i)
    assert.doesNotMatch(html, /pattern=|mask=/)
  }
  const html = render(h(Input, { type:"tel", mask:"phone-ru", defaultValue:"89001112233" }))
  assert.match(html, /value="\+7 \(900\) 111-22-33"/)
  assert.match(html, /pattern=/)
  assert.doesNotMatch(html, /mask=/)
})

test("phone mask handles typing, paste, autofill, deletion and editing between separators", () => {
  for (const n of ["+7 (900) 111-22-33", "8 900 111 22 33", "9001112233", "79001112233"]) {
    assert.equal(phoneRU(n).value, "+7 (900) 111-22-33")
    let typed = ""
    for (const char of n) typed = phoneRU(typed + char).value
    assert.equal(typed, "+7 (900) 111-22-33")
  }
  assert.equal(phoneRU("abc").value, "")
  assert.equal(phoneRU("+7 (", 4, "deleteContentBackward").value, "")
  assert.deepEqual(phoneRU("+7 (900)111-22-33", 8, "deleteContentBackward"), {value:"+7 (901) 112-23-3", caret:6})
  assert.equal(phoneRU("+7 (900) 11122-33", 12, "deleteContentForward").value, "+7 (900) 111-23-3")
  assert.equal(phoneRU("+7 (910) 131-22-33", 11).caret, 11)
})
