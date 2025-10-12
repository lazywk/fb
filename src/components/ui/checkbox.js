import { b } from "../../utils/component-builder.js";

/**
 * @param {{
 *   label: string,
 *   checked: boolean,
 *   onChange: (v:boolean)=>void,
 *   id?: string,
 *   name?: string,
 *   className?: string,
 *   disabled?: boolean
 * }} props
 */
export default function Checkbox({
  label,
  checked = false,
  onChange,
  id = `chk-${Math.random().toString(36).slice(2)}`,
  name,
  className = "",
  disabled = false,
} = {}) {
  const input = b("input", {
    type: "checkbox",
    id,
    name,
    className: "checkbox-input",
    checked,
    disabled,
    onChange: (e) => {
      onChange?.(e.target.checked);
    },
  });

  const labelEl = b(
    "label",
    { htmlFor: id, className: "checkbox-label" },
    label
  );

  return b(
    "fieldset",
    { className: `login-remember ${className}`.trim() },
    input,
    labelEl
  );
}
