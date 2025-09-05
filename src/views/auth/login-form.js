import Button from "../../components/ui/button.js";
import { Input } from "../../components/ui/input.js";
import Link from "../../components/ui/link.js";
import { b } from "../../utils/component-builder.js";

export default function LoginForm() {
  const state = { email: "", password: "" };

  const emailInput = Input({
    id: "email",
    label: "Email",
    name: "email",
    onInput: (v) => (state.email = v),
  });

  const passwordInput = Input({
    id: "password",
    label: "Password",
    name: "password",
    type: "password",
    onInput: (v) => (state.password = v),
  });

  const formB = b(
    "div",
    { className: "login-form-bottom selection-none pb-3" },
    b(
      "fieldset",
      { className: "login-remember" },
      b("input", { type: "checkbox", id: "remember_me" }),
      b("label", { htmlFor: "remember_me" }, "Remember me")
    ),
    Link({ to: "about", text: "Forgot Password?", className: "login-link" })
  );

  function onSubmit(e) {
    e.preventDefault();
    console.log("submitted: ", state);
  }

  const form = b(
    "form",
    { onSubmit, className: "px-3 login-form w-full" },
    b(
      "h2",
      { className: "login-form-legend text-center" },
      "Sign In to Woorkroom"
    ),
    emailInput,
    passwordInput,
    formB,
    Button({ text: "Submit", className: "mx-auto" }),
    Link({
      to: "/auth/sign-up",
      text: "Don’t have an account?",
      className: "get-register-link text-center",
    })
  );

  return form;
}
