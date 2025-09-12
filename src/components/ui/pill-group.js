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

    // Mouse selects immediately
    el.onclick = () => {
      if (opt.disabled) return;
      selectAndFocus(idx); // ← tanlov + fokus
    };

    // Keyboard on the item itself
    el.onkeydown = (e) => {
      if (opt.disabled) return;
      handleKey(e, idx);
    };

    return el;
  }

  const items = options.map(makeItem);
  items.forEach((el) => root.appendChild(el));

  // --- Helpers ---
  function firstEnabledIndex() {
    return options.findIndex((o) => !o.disabled);
  }
  function lastEnabledIndex() {
    for (let i = options.length - 1; i >= 0; i--) {
      if (!options[i].disabled) return i;
    }
    return -1;
  }

  function focusIndex(nextIdx) {
    if (nextIdx < 0 || nextIdx >= items.length) return;
    if (options[nextIdx]?.disabled) return;
    items.forEach((el) => el.setAttribute("tabindex", "-1"));
    items[nextIdx].setAttribute("tabindex", "0");
    items[nextIdx].focus();
  }

  // Tanlovni yangilab, fokusni ham beradi
  function selectAndFocus(nextIdx, commit = false) {
    if (nextIdx < 0 || nextIdx >= options.length) return;
    if (options[nextIdx]?.disabled) return;

    // oldingi ni o‘chir
    if (items[currentIndex]) {
      items[currentIndex].dataset.active = "false";
      items[currentIndex].setAttribute("aria-checked", "false");
      items[currentIndex].setAttribute("tabindex", "-1");
    }

    // yangisini yoq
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

  // Arrow/Home/End ni tanlovga ham qo‘llash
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
        // keyingi enable bo‘lganini topamiz
        let i = idx;
        for (let k = 0; k < options.length; k++) {
          i = (i + 1) % options.length;
          if (!options[i].disabled) {
            selectAndFocus(i); // ← faqat fokus emas, tanlov ham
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

  // Qo‘shimcha: agar foydalanuvchi fieldset’ni fokuslab qo‘ysa, keylarni tutib olish
  // (masalan, brauzer/fokus boshqaruvi sababli)
  root.onkeydown = (e) => {
    const active = document.activeElement;
    const idx = items.indexOf(active);
    if (idx !== -1) handleKey(e, idx);
  };

  // boshlang‘ich holatni aniq qo‘llash
  selectAndFocus(currentIndex, false);

  return root;
}
