"use client"

import * as React from "react"
import { Eye, EyeOff } from "../icons.js"
import { cn } from "../lib/utils.js"
import { phoneRU } from "../lib/phone.js"

type FieldProps = React.ComponentProps<"input"> & { mask?: "phone-ru" }
type InputProps = FieldProps & { passwordToggle?: boolean }

function Input({ passwordToggle = true, ...props }: InputProps) {
  return props.type === "password" && passwordToggle
    ? <PasswordInput {...props} />
    : <InputField {...props} />
}

function PasswordInput({ id, className, ...props }: FieldProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const [revealed, setRevealed] = React.useState(false)
  const visible = revealed && !props.disabled
  const Icon = visible ? EyeOff : Eye

  return (
    <span data-slot="password-input" className="relative inline-flex w-full min-w-0 items-center">
      <InputField
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        {...props}
        id={inputId}
        type={visible ? "text" : "password"}
        className={cn(className, "pe-10 [&::-ms-reveal]:hidden")}
      />
      <button
        type="button"
        aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
        aria-controls={inputId}
        disabled={props.disabled}
        className="absolute end-1 grid size-7 place-items-center rounded-sm text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
        onMouseDown={event => event.preventDefault()}
        onClick={() => setRevealed(previous => !previous)}
      >
        <Icon size={16} />
      </button>
    </span>
  )
}

function InputField({ className, type, mask, ...props }: FieldProps) {
  const masked = type === "tel" && mask === "phone-ru"
  const format = (v: InputProps["value"]) =>
    typeof v === "string" || typeof v === "number" ? phoneRU(String(v)).value : v
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
      {...(masked && {
        inputMode: props.inputMode ?? "tel",
        pattern: props.pattern ?? String.raw`\+7 \([0-9]{3}\) [0-9]{3}-[0-9]{2}-[0-9]{2}`,
        value: format(props.value),
        defaultValue: format(props.defaultValue),
        onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
          const el = event.currentTarget
          const next = phoneRU(el.value, el.selectionStart ?? el.value.length, (event.nativeEvent as InputEvent).inputType)
          if (el.value !== next.value) {
            el.value = next.value
            el.setSelectionRange(next.caret, next.caret)
          }
          props.onChange?.(event)
        },
      })}
    />
  )
}

export { Input }
