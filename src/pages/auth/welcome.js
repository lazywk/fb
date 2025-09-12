import Button from "../../components/ui/button.js";
import { SVG } from "../../components/ui/svg.js";
import { b } from "../../utils/component-builder.js";

export function WelcomePage() {
  const img = b("img", {
    src: "/src/assets/welcome.svg",
    width: 500,
  });

  const btn = Button({ text: "Let's start", iconPosition: "right" });

  SVG("/src/assets/arrow-right.svg").then((svgEl) => {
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
