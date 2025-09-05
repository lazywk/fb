import { b } from "../../utils/component-builder.js";

export default function Button({
  text = "",
  startIcon,
  onlyIcon = false,
  className = "",
  disabled = false,
  ...btnProps
} = {}) {
  const btn = b(
    "button",
    {
      className: `btn ${className} ${disabled ? "disabled" : ""}`.trim(),
      ...btnProps,
      disabled: disabled,
    },
    startIcon || "",
    !onlyIcon ? b("span", undefined, text) : ""
  );

  return btn;
}
