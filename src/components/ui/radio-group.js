import { b } from "../../utils/component-builder.js";

/**
 * @param {{
 *   options: Array<{value: string, label: string, disabled?: boolean}>,
 *   name: string,
 *   value?: string,
 *   defaultValue?: string,
 *   setValue?: (v: string) => void,
 *   legend?: string,
 *   required?: boolean,
 *   className?: string
 * }} props
 */

export default function RadioGroup(props) {
  const {
    options = [],
    name,
    value,
    defaultValue,
    setValue,
    legend,
    required = false,
    className = "",
  } = props;

  if (!name) {
    throw new Error("RadioGroup: `name` prop is required.");
  }

  let internal = value ?? defaultValue ?? null;

  const root = b("fieldset", {
    className: `radio-group ${className}`.trim(),
    role: "radiogroup",
  });

  if (legend) {
    root.appendChild(b("legend", { className: "radio-group-legend" }, legend));
  }

  const isChecked = (val) => {
    if (value != null) return val === value;
    return val === internal;
  };

  function onChange(val) {
    if (setValue) setValue(val);
    if (value == null) {
      internal = val;
    }
  }

  options.forEach((opt, idx) => {
    const id = `${name}-${idx}-${Math.random().toString(36).slice(2, 6)}`;

    const input = b("input", {
      type: "radio",
      id,
      name,
      value: opt.value,
      checked: isChecked(opt.value),
      disabled: !!opt.disabled,
      required: !!required,
      onchange: () => onChange(opt.value),
    });

    const label = b(
      "label",
      { className: "radio-group-label", for: id },
      opt.label
    );

    const item = b("div", { className: "radio-group-item" }, input, label);
    root.appendChild(item);
  });

  root.setValue = (nextVal) => {
    if (value != null) {
      console.warn(
        "RadioGroup is controlled; call setValue/parent state instead."
      );
      return;
    }
    internal = nextVal;
    const inputs = root.querySelectorAll(`input[type="radio"][name="${name}"]`);
    inputs.forEach((inp) => {
      inp.checked = inp.value === nextVal;
    });
  };

  return root;
}
