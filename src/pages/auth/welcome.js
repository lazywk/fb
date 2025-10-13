import Button from "../../components/ui/button.js";
import { SVG } from "../../components/ui/svg.js";
import { checkAuthentication } from "../../utils/auth.js";
import { b } from "../../utils/component-builder.js";

export function WelcomePage() {
  checkAuthentication();

  const img = b("img", {
    src: "/assets/welcome.svg",
    width: 500,
  });

  function handleStart() {
    window.location.replace("/#/app/dashboard");
  }

  const btn = Button({
    text: "Let's start",
    iconPosition: "right",
    onclick: handleStart,
  });

  SVG("/assets/arrow-right.svg").then((svgEl) => {
    btn.appendChild(svgEl);
  });

  const content = b(
    "div",
    { className: "welcome-content w-full h-full" },
    img,
    b("h2", { className: "welcome-title" }, "You are successfully registered!"),
    btn
  );

  return content;
}
