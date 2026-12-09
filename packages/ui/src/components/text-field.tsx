"use client";

import { Input, type InputProps, type InputRef } from "antd";
import { useId, type ReactNode, type Ref } from "react";
import { antSize, type ControlSize } from "./button.js";

export interface TextFieldProps extends Omit<InputProps, "onChange" | "size"> {
  /** Visible label associated with the input. */
  label?: ReactNode;
  /** Help text read alongside the input. */
  description?: ReactNode;
  /** Validation message. Sets the input's error status and accessible description. */
  error?: ReactNode;
  /** Calls with the new string after editing or clearing. */
  onValueChange?: (value: string) => void;
  size?: ControlSize;
  ref?: Ref<InputRef>;
}

/** Edits a single line of text with an optional label, hint and validation message. */
export function TextField({
  label,
  description,
  error,
  onValueChange,
  size = "md",
  status,
  id,
  required,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hasDescription = description != null && description !== false;
  const hasError = error != null && error !== false;
  const descriptionId = hasDescription ? inputId + "-description" : undefined;
  const errorId = hasError ? inputId + "-error" : undefined;
  const references = [describedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="ebobo-field">
      {label != null && (
        <label className="ebobo-field-label" htmlFor={inputId}>
          {label}
          {required && <span className="ebobo-field-required" aria-hidden="true">*</span>}
        </label>
      )}
      <Input
        {...props}
        id={inputId}
        required={required}
        size={antSize[size]}
        status={hasError ? "error" : status}
        aria-invalid={hasError || status === "error" ? true : ariaInvalid}
        aria-describedby={references}
        onChange={onValueChange && ((event) => onValueChange(event.target.value))}
      />
      {hasDescription && <span id={descriptionId} className="ebobo-field-description">{description}</span>}
      {hasError && <span id={errorId} className="ebobo-field-error">{error}</span>}
    </div>
  );
}
