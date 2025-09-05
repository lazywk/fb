import { Img } from "../../components/elements/img.js";
import Button from "../../components/ui/button.js";
import { TextInput } from "../../components/ui/text-input.js";
import { b } from "../../utils/component-builder.js";

export default function LoginForm() {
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

  function onSubmit(e) {
    e.preventDefault();
    console.log("submitted: ", state);
  }

  const form = b(
    "form",
    { onSubmit, className: "px-3 login-from w-full" },
    b(
      "h2",
      { className: "login-form-legend text-center" },
      "Sign In to Woorkroom"
    ),
    emailInput,
    passwordInput,
    Button({
      text: "Submit",
      disabled: true
    })
  );

  return form;
}
