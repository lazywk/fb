import Button from "../../components/ui/button.js";
import Checkbox from "../../components/ui/checkbox.js";
import { Input } from "../../components/ui/input.js";
import Link from "../../components/ui/link.js";
import { login, loginSuccess } from "../../utils/auth.js";
import { b } from "../../utils/component-builder.js";
import { showToast, toast } from "../../utils/show-toast.js";

export default function LoginForm() {
  const state = { email: "", password: "", rememberMe: false };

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

  const checkbox = Checkbox({
    label: "Remember me",
    checked: state.rememberMe,
    onChange: (val) => {
      state.rememberMe = val;
    },
    name: "rememberMe",
  });

  const components = {
    email: emailInput,
    password: passwordInput,
  };

  function onSubmit(e) {
    submitBtn.setLoading(true);
    e.preventDefault();
    Object.values(components).forEach((f) => f.clearError());
    login(state)
      .then(() => {
        setTimeout(() => {
          submitBtn.setLoading(false);
          toast.success("Login is successifully");
          loginSuccess();
        }, 500);
      })
      .catch((err) => {
        submitBtn.setLoading(false);
        for (const [k, v] of Object.entries(err)) {
          components[k].setError(v);
        }
      });
  }

  const submitBtn = Button({
    text: "Submit",
    className: "mx-auto",
    type: "submit",
  });

  const form = b(
    "form",
    {
      className: "px-3 login-form w-full",
      noValidate: true,
      onsubmit: onSubmit,
    },
    b(
      "h2",
      { className: "login-form-legend text-center" },
      "Sign In to Woorkroom"
    ),
    emailInput,
    passwordInput,
    b(
      "div",
      { className: "login-form-bottom selection-none pb-3" },
      checkbox,
      Link({ to: "about", text: "Forgot Password?", className: "login-link" })
    ),
    submitBtn,
    b("button", { type: "submit", style: "display:none" }), // implicit submit
    Link({
      to: "/auth/sign-up",
      text: "Don’t have an account?",
      className: "get-register-link text-center",
    })
  );

  submitBtn.addEventListener("click", () => {
    if (typeof form.requestSubmit === "function") form.requestSubmit();
    else
      form.dispatchEvent(
        new Event("submit", { cancelable: true, bubbles: true })
      );
  });

  return form;
}
