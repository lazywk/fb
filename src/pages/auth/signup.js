import { AuthLayout } from "../../components/layout/auth-layout.js";
import { TextInput } from "../../components/ui/text-input.js";
import { b } from "../../utils/component-builder.js";

export function SignUpPage() {
  const state = { email: "", password: "" };

  const emailInput = TextInput({
    id: "email",
    label: "Email",
    name: "email",
    onInput: (v) => (state.email = v),
  });

  const passwordInput = TextInput({
    id: "password",
    label: "Password",
    name: "password",
    type: "password",
    onInput: (v) => (state.password = v),
  });

  const btn = b("button", { type: "submit" }, "Submit");

  function onSubmit(e) {
    e.preventDefault();
    console.log("submitted: ", state);
  }

  const form = b(
    "form",
    { onSubmit, className: "px-3" },
    emailInput,
    passwordInput,
    btn
  );

  return AuthLayout({ content: form });
}
