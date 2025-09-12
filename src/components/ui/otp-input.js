import { b } from "../../utils/component-builder.js";

export function OTPInput({
  value = "",
  label = "",
  name = "",
  error = null,
  wrapperClassName = "",
  className = "",
  len = 4,
  onChange,
  onComplete,
  ...props
}) {
  const vals = Array.from({ length: len }, (_, i) => value[i] ?? "");

  const groupId = `otp_${name || Math.random().toString(36).slice(2)}`;
  const errId = `${groupId}_error`;

  const legend = label
    ? b(
        "legend",
        {
          id: `${groupId}_label`,
          className: "form-label" + (error ? " error" : ""),
        },
        label
      )
    : "";

  const fields = b("div", {
    className: "otp-group",
    role: "group",
    "aria-labelledby": label ? `${groupId}_label` : undefined,
    "aria-describedby": error ? errId : undefined,
  });

  const hidden = name
    ? b("input", { type: "hidden", name, value: vals.join("") })
    : null;

  const focusAt = (idx) => {
    const el = fields.children[idx];
    if (el) el.focus();
  };

  const updateHiddenAndNotify = () => {
    const total = vals.join("");
    if (hidden) hidden.value = total;
    onChange?.(total);
    if (total.length === len && !vals.includes("")) {
      onComplete?.(total);
    }
  };

  const distributeFrom = (startIdx, text) => {
    const digits = String(text).replace(/\D/g, "");
    let i = startIdx;
    for (const ch of digits) {
      if (i >= len) break;
      vals[i] = ch;
      fields.children[i].value = ch;
      i++;
    }
    if (i < len) focusAt(i);
    updateHiddenAndNotify();
  };

  for (let i = 0; i < len; i++) {
    const input = b("input", {
      id: `${groupId}_${i}`,
      className: `text-input otp-input-item ${className}`.trim(),
      type: "text",
      inputmode: "numeric",
      pattern: "\\d*",
      autocomplete: "one-time-code",
      "data-index": i,
      value: vals[i],
      "aria-invalid": error ? "true" : "false",
      ...props,
    });

    input.addEventListener("input", (e) => {
      let v = String(e.target.value).replace(/\D/g, "");
      if (v.length > 1) {
        e.target.value = "";
        distributeFrom(i, v);
        return;
      }
      v = v.slice(0, 1);
      e.target.value = v;
      vals[i] = v || "";
      if (v && i < len - 1) focusAt(i + 1);
      updateHiddenAndNotify();
    });

    input.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text");
      distributeFrom(i, text);
    });

    input.addEventListener("focus", (e) => {
      e.target.select?.();
    });

    input.addEventListener("keydown", (e) => {
      const idx = Number(e.currentTarget.dataset.index);

      if (e.key === "Backspace") {
        if (e.currentTarget.value) {
          vals[idx] = "";
          e.currentTarget.value = "";
          updateHiddenAndNotify();
        } else if (idx > 0) {
          focusAt(idx - 1);
          const prev = fields.children[idx - 1];
          vals[idx - 1] = "";
          prev.value = "";
          updateHiddenAndNotify();
        }
        e.preventDefault();
        return;
      }

      if (e.key === "ArrowLeft") {
        if (idx > 0) focusAt(idx - 1);
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        if (idx < len - 1) focusAt(idx + 1);
        e.preventDefault();
      } else if (e.key === "Home") {
        focusAt(0);
        e.preventDefault();
      } else if (e.key === "End") {
        focusAt(len - 1);
        e.preventDefault();
      } else if (e.key === "Enter") {
        const total = vals.join("");
        if (total.length === len && !vals.includes("")) onComplete?.(total);
        e.preventDefault();
      }
    });

    fields.appendChild(input);
  }

  const errorEl = error
    ? b(
        "span",
        { id: errId, className: "error-message", "aria-live": "polite" },
        error
      )
    : "";

  const wrapper = b(
    "fieldset",
    { id: groupId, className: `form-control ${wrapperClassName || ""}`.trim() },
    legend || "",
    fields,
    errorEl || "",
    hidden || ""
  );

  return wrapper;
}
