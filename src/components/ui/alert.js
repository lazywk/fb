import { b } from "../../utils/component-builder.js";
import { Img } from "../elements/img.js";

/**
 * @param {Object} props
 * @param {string} [props.text]
 * @param {"info" | "error" | "warning" | "success"} [props.variant]
 * @param {string} [props.className]
 * @param {any} [props.spanProps]
 * @returns {HTMLSpanElement}
 */

export default function Alert({
  text = "",
  className = "",
  variant = "info",
  ...spanProps
} = {}) {
  const span = b(
    "span",
    {
      className: `alert ${className} alert-${variant}`.trim(),
      ...spanProps,
    },
    Img({ src: "/src/assets/info.svg", width: 20 }),
    b("span", { className: "alert-text" }, text)
  );

  return span;
}
