import { b } from "../../utils/component-builder.js";

/**
 * @param {{
 *   options: Array<{value: string, label: string, disabled?: boolean}>,
 *   setValue: (v: string) => void,
 *   defaultValue?: string,
 *   name?: string,
 *   className?: string,
 *   legend?: string
 * }} props
 */
export default function PillGroup({
  options = [],
  setValue,
  defaultValue,
  name,
  className = "",
  legend,
} = {}) {
  let currentIndex = Math.max(
    0,
    options.findIndex((o) => o.value === defaultValue)
  );
  if (currentIndex === -1) currentIndex = 0;
  let currentValue = options[currentIndex]?.value ?? "";

  const root = b(
    "fieldset",
    { className: `pill-group ${className}`.trim(), role: "radiogroup" },
    legend ? b("legend", { className: "pill-group-legend" }, legend) : ""
  );

  const hidden = name
    ? b("input", { type: "hidden", name, value: currentValue })
    : null;
  if (hidden) root.appendChild(hidden);

  function makeItem(opt, idx) {
    const isChecked = idx === currentIndex;
    const el = b(
      "div",
      {
        className: "pill-group-label",
        role: "radio",
        "aria-checked": String(isChecked),
        "data-value": opt.value,
        "data-active": String(isChecked),
        tabindex: isChecked ? "0" : "-1",
        "aria-disabled": opt.disabled ? "true" : undefined,
      },
      b("span", {}, opt.label)
    );

    el.onclick = () => {
      if (opt.disabled) return;
      selectAndFocus(idx);
    };

    el.onkeydown = (e) => {
      if (opt.disabled) return;
      handleKey(e, idx);
    };

    return el;
  }

  const items = options.map(makeItem);
  items.forEach((el) => root.appendChild(el));

  function firstEnabledIndex() {
    return options.findIndex((o) => !o.disabled);
  }
  function lastEnabledIndex() {
    for (let i = options.length - 1; i >= 0; i--) {
      if (!options[i].disabled) return i;
    }
    return -1;
  }

  function selectAndFocus(nextIdx, commit = false) {
    if (nextIdx < 0 || nextIdx >= options.length) return;
    if (options[nextIdx]?.disabled) return;

    if (items[currentIndex]) {
      items[currentIndex].dataset.active = "false";
      items[currentIndex].setAttribute("aria-checked", "false");
      items[currentIndex].setAttribute("tabindex", "-1");
    }

    currentIndex = nextIdx;
    currentValue = options[currentIndex].value;

    const el = items[currentIndex];
    el.dataset.active = "true";
    el.setAttribute("aria-checked", "true");
    el.setAttribute("tabindex", "0");
    el.focus();

    if (hidden) hidden.value = currentValue;
    if (commit && typeof setValue === "function") setValue(currentValue);
  }

  function handleKey(e, idx) {
    switch (e.key) {
      case " ":
      case "Enter":
        e.preventDefault();
        selectAndFocus(idx);
        break;
      case "ArrowRight":
      case "ArrowDown": {
        e.preventDefault();
        let i = idx;
        for (let k = 0; k < options.length; k++) {
          i = (i + 1) % options.length;
          if (!options[i].disabled) {
            selectAndFocus(i);
            break;
          }
        }
        break;
      }
      case "ArrowLeft":
      case "ArrowUp": {
        e.preventDefault();
        let i = idx;
        for (let k = 0; k < options.length; k++) {
          i = (i - 1 + options.length) % options.length;
          if (!options[i].disabled) {
            selectAndFocus(i);
            break;
          }
        }
        break;
      }
      case "Home":
        e.preventDefault();
        selectAndFocus(firstEnabledIndex());
        break;
      case "End":
        e.preventDefault();
        selectAndFocus(lastEnabledIndex());
        break;
    }
  }

  root.onkeydown = (e) => {
    const active = document.activeElement;
    const idx = items.indexOf(active);
    if (idx !== -1) handleKey(e, idx);
  };

  selectAndFocus(currentIndex, false);

  return root;
}
