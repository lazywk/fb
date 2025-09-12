import { b } from "../../utils/component-builder.js";

function makeSpinner() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("aria-hidden", "true");
  const c = document.createElementNS(ns, "circle");
  c.setAttribute("cx", "12");
  c.setAttribute("cy", "12");
  c.setAttribute("r", "10");
  c.setAttribute("stroke-width", "3");
  c.setAttribute("fill", "none");
  c.classList.add("btn-spinner-circle");
  svg.appendChild(c);
  svg.classList.add("btn-spinner");
  return svg;
}

/**
 * @param {{
 *  text?: string,
 *  variant?: "default"|"secondary"|"outlined"|"link",
 *  iconPosition?: "left"|"right",
 *  icon?: HTMLElement|SVGElement,
 *  className?: string,
 *  disabled?: boolean,
 *  loading?: boolean,
 *  spinner?: HTMLElement|SVGElement,
 *  btnProps?: Partial<HTMLButtonElement>
 * }} props
 */

export default function Button({
  text = "",
  icon,
  className = "",
  variant = "default",
  iconPosition = "left",
  disabled = false,
  loading = false,
  spinner,
  btnProps = {},
} = {}) {
  if (iconPosition !== "left" && iconPosition !== "right")
    iconPosition = "left";

  const leftSlot = b("span", { className: "btn-slot btn-slot-left" });
  const rightSlot = b("span", { className: "btn-slot btn-slot-right" });
  const labelEl = text ? b("span", { className: "btn-label" }, text) : null;

  const leftIconEl =
    icon && iconPosition === "left" ? icon.cloneNode(true) : null;
  const rightIconEl =
    icon && iconPosition === "right" ? icon.cloneNode(true) : null;

  const spinnerEl = spinner ? spinner.cloneNode(true) : makeSpinner();

  const classes = [
    "btn",
    className,
    (disabled || loading) && "disabled",
    loading && "is-loading",
    `btn-${variant}`,
  ]
    .filter(Boolean)
    .join(" ");

  const children = [];
  children.push(leftSlot);
  if (labelEl) children.push(labelEl);
  children.push(rightSlot);

  const btn = b(
    "button",
    {
      type: btnProps.type ?? "button",
      className: classes,
      "aria-busy": loading ? "true" : "false",
      disabled: disabled || loading,
      ...btnProps,
    },
    ...children
  );

  if (!text && !btn.getAttribute("aria-label")) {
    btn.setAttribute("aria-label", loading ? "Loading" : "Button");
  }

  const mountSpinner = () => {
    unmountSpinner();
    const slot = iconPosition === "left" ? leftSlot : rightSlot;
    slot.appendChild(spinnerEl);
  };
  const unmountSpinner = () => {
    if (spinnerEl.parentNode) spinnerEl.parentNode.removeChild(spinnerEl);
  };
  const showIcons = (show) => {
    if (leftIconEl || rightIconEl) {
      leftSlot.innerHTML = "";
      rightSlot.innerHTML = "";
      if (show) {
        if (leftIconEl) leftSlot.appendChild(leftIconEl);
        if (rightIconEl) rightSlot.appendChild(rightIconEl);
      }
    }
  };

  if (loading) {
    showIcons(false);
    mountSpinner();
  } else {
    showIcons(true);
    unmountSpinner();
  }

  btn.setLoading = (isLoading) => {
    btn.classList.toggle("is-loading", !!isLoading);
    btn.setAttribute("aria-busy", isLoading ? "true" : "false");
    btn.disabled = !!isLoading || !!disabled;

    if (isLoading) {
      showIcons(false);
      mountSpinner();
    } else {
      unmountSpinner();
      showIcons(true);
    }

    if (!text && !btnProps["aria-label"] && !btnProps.title) {
      btn.setAttribute("aria-label", isLoading ? "Loading" : "Button");
    }
  };

  return btn;
}
