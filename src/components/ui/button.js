import { b } from "../../utils/component-builder.js";

/**
 * @param variant "default" | "secondary" | "outlined" | "link"
 * @param icon HTMLImgElement | HTMLSVGElement | undefined
 */

export default function Button({
  text = "",
  icon,
  className = "",
  variant = "default",
  disabled = false,
  ...btnProps
} = {}) {
  const btn = b(
    "button",
    {
      className: `btn ${className} ${
        disabled ? "disabled" : ""
      } btn-${variant}`.trim(),
      ...btnProps,
      disabled: disabled,
    },
    icon || "",
    !!text ? b("span", undefined, text) : ""
  );

  return btn;
}
