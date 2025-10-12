import { b } from "../../utils/component-builder.js";

/**
 * @param {Object} props
 * @param {string} [props.src]
 * @param {string} [props.className]
 * @param {"white" | "blue"} [props.color]
 * @param {number} [props.size]
 * @HTMLDivElement
 */

export function Logo({ size = 32, withName = false, color = "blue" } = {}) {
  const img = b("img", {
    src: `/assets/logo-${color}.svg`,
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
