// The country code is part of the display, not one of the ten local digits.
export function phoneRU(raw: string, caret = raw.length, deletion = "") {
  const digits = raw.replace(/\D/g, "")
  const hasPrefix = /^\s*\+7/.test(raw) || (/^[78]/.test(digits) && (digits.length === 1 || digits.length > 10))
  const prefix = Number(hasPrefix)
  let local = digits.slice(prefix)
  let offset = Math.max(0, raw.slice(0, caret).replace(/\D/g, "").length - prefix)

  // Deleting just a separator would put it straight back and trap the caret.
  const backward = deletion === "deleteContentBackward"
  if ((backward || deletion === "deleteContentForward") && raw[caret] && /\d/.test(raw[caret])) {
    const gap = offset === 3 ? ") " : offset === 6 || offset === 8 ? "-" : ""
    const boundary = raw.slice(0, caret).match(/\D*$/)?.[0] ?? ""
    if (gap && boundary !== gap) {
      if (backward) offset--
      local = local.slice(0, offset) + local.slice(offset + 1)
    }
  }
  local = local.slice(0, 10)
  if (!local) {
    const value = hasPrefix && !deletion.startsWith("delete") ? "+7" : ""
    return { value, caret: value.length }
  }
  let value = "+7 ("
  let position = value.length
  for (let i = 0; i < local.length; i++) {
    if (i === 3) value += ") "
    if (i === 6 || i === 8) value += "-"
    if (i === offset) position = value.length
    value += local[i]
  }
  return { value, caret: offset >= local.length ? value.length : position }
}
