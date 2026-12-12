import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/InputOTP",
  id: "компоненты-формы-inputotp",
  component: InputOTP,
  parameters: { docs: { description: { component: "Поле для короткого одноразового кода. Поддерживает вставку и последовательную навигацию.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@ebobo/ui";


export function Example() {
  return (
    <InputOTP maxLength={6} aria-label="Код подтверждения">
      <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
    </InputOTP>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <InputOTP maxLength={6} aria-label="Код подтверждения">
      <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
    </InputOTP>
  ),
};
