import { b } from "../../utils/component-builder.js";

export function Logo({ size = 32, withName = false } = {}) {
  const img = b("img", {
    src: "/src/assets/logo.svg",
    className: "logo-img",
    width: size,
  });

  if (!withName) {
    return img;
  }

  return b(
    "div",
    { className: "logo-wrapper" },
    img,
    b("h2", { className: "logo-text" }, "Woorkroom")
  );
}
