import { b } from "../../utils/component-builder.js";

export function TextInput({
  type = "text",
  value = "",
  name,
  label,
  error = null,
  wrapperClassName = "",
  onInput,
  ...props
}) {
  const input = b("input", {
    id: name,
    onInput: (v) => onInput?.(v.target.value),
    className: "text-input " + props?.className + (!!error && " error"),
    placeholder: props?.placeholder ?? label,
    ...props,
  });

  const lbl = b(
    "form-label",
    { htmlFor: name, className: "form-label " + (!!error && "error") },
    label
  );

  const wrapper = b(
    "fieldset",
    {
      className: "form-control " + wrapperClassName,
    },
    lbl,
    input,
    !!error ? b("span", { className: "error-message" }, error) : ""
  );

  return wrapper;
}
