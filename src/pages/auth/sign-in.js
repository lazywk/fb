import { Img } from "../../components/elements/img.js";
import { Logo } from "../../components/elements/logo.js";
import { LoginLayout } from "../../components/layout/login-layout.js";
import { b } from "../../utils/component-builder.js";
import LoginForm from "../../views/auth/login-form.js";

export function SignInPage() {
  const leftCover = b(
    "div",
    { className: "login-cover w-full h-full p-5" },
    Logo({ size: 43, withName: true }),
    b(
      "h1",
      {
        className: "login-cover-text",
      },
      "Your place to work Plan. Create. Control."
    ),
    Img({ src: "/src/assets/auth-cover-img.svg", width: 440, height: 320 })
  );

  const signInForm = b(
    "div",
    { className: "login-form-container" },
    LoginForm()
  );

  const content = b(
    "div",
    { className: "login-wrapper w-full h-full" },
    leftCover,
    signInForm
  );

  return LoginLayout({ content });
}
