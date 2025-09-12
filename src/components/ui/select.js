import { b } from "../../utils/component-builder.js";

/**
 * props:
 *   options: Array<{id: string|number, name: string}>
 *   valueKey?: string
 *   labelKey?: string
 *   label?: string
 *   value?: string|number
 *   setValue: (v: string|number) => void
 *   id?: string
 *   name?: string
 */

export default function Select({
  options = [],
  labelKey = "name",
  valueKey = "id",
  label = "Select",
  value,
  setValue,
  id,
  name,
  ...props
}) {
  let open = false;
  let activeIndex = Math.max(
    0,
    options.findIndex((o) => String(o[valueKey]) === String(value))
  );

  const uid = id || "sel-" + Math.random().toString(36).slice(2, 7);
  const listId = uid + "-list";

  const root = b("div", { className: "select " + (props.className || "") });

  const trigger = b(
    "button",
    {
      type: "button",
      className: "select-trigger w-full",
      "aria-expanded": "false",
      "aria-controls": listId,
      id: uid,
      onClick: toggle,
    },
    options[activeIndex]?.[labelKey] ?? label
  );

  const indicator = document.createElement("span");
  indicator.className = "select-indicator";
  indicator.setAttribute("aria-hidden", "true");
  indicator.innerHTML = `<svg width="10" height="6" viewBox="0 0 10 6" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">
       <path fill-rule="evenodd" clip-rule="evenodd"
         d="M9.70711 0.292893C10.0676 0.653377 10.0953 1.22061 9.7903 1.6129L9.70711 1.70711L5.70711 5.70711C5.34662 6.06759 4.77939 6.09532 4.3871 5.7903L4.29289 5.70711L0.292893 1.70711C-0.0976311 1.31658 -0.0976311 0.683418 0.292893 0.292893C0.653377 -0.0675907 1.22061 -0.0953203 1.6129 0.209705L1.70711 0.292893L5 3.585L8.29289 0.292893C8.65338 -0.0675907 9.22061 -0.0953203 9.6129 0.209705L9.70711 0.292893Z" fill="#7D8592"/>
     </svg>`;

  const list = b("ul", {
    id: listId,
    role: "listbox",
    className: "select-content hidden",
    tabIndex: -1,
    "aria-labelledby": uid,
    onKeydown: onListKeyDown,
  });

  function buildOptions() {
    list.replaceChildren();
    options.forEach((opt, i) => {
      const li = b(
        "li",
        {
          role: "option",
          className: "select-item",
          "data-value": String(opt[valueKey]),
          "aria-selected": String(i === activeIndex),
          tabIndex: -1,
          onClick: () => commit(i),
        },
        opt[labelKey]
      );
      list.appendChild(li);
    });
    updateAria();
  }

  function updateAria() {
    trigger.setAttribute("aria-expanded", String(open));
    root.dataset.open = String(open);
    const items = [...list.children];
    items.forEach((el, i) =>
      el.setAttribute("aria-selected", String(i === activeIndex))
    );
    const activeEl = items[activeIndex];
    if (activeEl?.id == null)
      activeEl && (activeEl.id = listId + "-opt-" + activeIndex);
    trigger.setAttribute("aria-activedescendant", activeEl ? activeEl.id : "");
  }

  function openList() {
    if (open) return;
    open = true;
    list.classList.remove("hidden");
    updateAria();
    focusActive();
    addDocListeners();
  }
  function closeList() {
    if (!open) return;
    open = false;
    list.classList.add("hidden");
    updateAria();
    trigger.focus();
    removeDocListeners();
  }
  function toggle() {
    open ? closeList() : openList();
  }

  function focusActive() {
    const el = list.children[activeIndex];
    el && el.focus();
  }

  function onListKeyDown(e) {
    const max = options.length - 1;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = Math.min(activeIndex + 1, max);
      updateAria();
      focusActive();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      updateAria();
      focusActive();
    } else if (e.key === "Home") {
      e.preventDefault();
      activeIndex = 0;
      updateAria();
      focusActive();
    } else if (e.key === "End") {
      e.preventDefault();
      activeIndex = max;
      updateAria();
      focusActive();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      commit(activeIndex);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeList();
    } else if (e.key === "Tab") {
      closeList();
    }
  }

  function commit(index) {
    activeIndex = index;
    const opt = options[activeIndex];
    trigger.textContent = opt?.[labelKey] ?? label;
    // if (hidden) hidden.value = opt[valueKey];
    setValue && setValue(opt[valueKey]);
    closeList();
  }

  const onDocMouseDown = (e) => {
    if (!root.contains(e.target)) closeList();
  };
  function addDocListeners() {
    document.addEventListener("mousedown", onDocMouseDown);
  }
  function removeDocListeners() {
    document.removeEventListener("mousedown", onDocMouseDown);
  }

  root.dispose = () => {
    removeDocListeners();
  };

  root.setValue = (nextVal) => {
    const idx = options.findIndex(
      (o) => String(o[valueKey]) === String(nextVal)
    );
    if (idx !== -1) {
      activeIndex = idx;
      trigger.textContent = options[idx][labelKey];
      updateAria();
    }
  };

  buildOptions();
  root.append(trigger, indicator, list);
  root.dataset.open = String(open);

  if (name) {
    const hidden = b("input", {
      type: "hidden",
      name,
      value: options[activeIndex]?.[valueKey] ?? "",
    });
    root.appendChild(hidden);
  }

  return root;
}
