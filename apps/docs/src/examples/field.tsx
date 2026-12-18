import { useState } from "react";
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@ebobo/ui";

export default function Example() {
  const [amount, setAmount] = useState("-4");
  const invalid = Number(amount) <= 0;
  return (
    <Field data-invalid={invalid} className="max-w-sm">
      <FieldLabel htmlFor="field-amount">Сумма, ₽</FieldLabel>
      <Input
        id="field-amount"
        type="number"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={invalid ? "field-help field-error" : "field-help"}
      />
      <FieldDescription id="field-help">Укажи сумму в рублях.</FieldDescription>
      {invalid && <FieldError id="field-error">Сумма должна быть больше нуля.</FieldError>}
    </Field>
  );
}
