import { b } from "../../utils/component-builder.js";

/**
 * Controlled checkbox component.
 * @param {{
 *   label: string,             // Yorliq matni
 *   checked: boolean,          // Joriy holat (true/false)
 *   onChange: (v:boolean)=>void,// Holat o'zgarganda callback
 *   id?: string,               // ixtiyoriy ID (default: generated)
 *   name?: string,             // ixtiyoriy form name
 *   className?: string,        // ixtiyoriy qo‘shimcha klasslar
 *   disabled?: boolean         // ixtiyoriy disabled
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
