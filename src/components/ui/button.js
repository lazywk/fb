import { b } from "../../utils/component-builder.js";

function makeSpinner() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "12");
  svg.setAttribute("height", "12");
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
 *  onClick?: (e: MouseEvent) => void,
 *  onclick?: (e: MouseEvent) => void,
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
  onClick,
  onclick,
  btnProps = {},
} = {}) {
  const VARIANTS = new Set(["default", "secondary", "outlined", "link"]);
  if (!VARIANTS.has(variant)) variant = "default";
  if (iconPosition !== "left" && iconPosition !== "right")
    iconPosition = "left";

  const {
    onClick: onClickInProps,
    onclick: onclickInProps,
    type: btnType,
    ...restBtnProps
  } = btnProps;
  const clickHandler = onClick || onclick || onClickInProps || onclickInProps;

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

  const children = [leftSlot];
  if (labelEl) children.push(labelEl);
  children.push(rightSlot);

  const btn = b(
    "button",
    {
      type: btnType ?? "button",
      className: classes,
      "aria-busy": loading ? "true" : "false",
      disabled: disabled || loading,
      ...restBtnProps,
    },
    ...children
  );

  if (typeof clickHandler === "function") {
    btn.addEventListener("click", (e) => {
      if (btn.disabled) return;
      clickHandler.call(btn, e);
    });
  }

  if (!text && !btn.getAttribute("aria-label")) {
    btn.setAttribute("aria-label", loading ? "Loading" : "Button");
  }

  const mountSpinner = () => {
    unmountSpinner();
    (iconPosition === "left" ? leftSlot : rightSlot).appendChild(spinnerEl);
  };
  const unmountSpinner = () => {
    if (spinnerEl.parentNode) spinnerEl.parentNode.removeChild(spinnerEl);
  };
  const showIcons = (show) => {
    leftSlot.textContent = "";
    rightSlot.textContent = "";
    if (show) {
      if (leftIconEl) leftSlot.appendChild(leftIconEl);
      if (rightIconEl) rightSlot.appendChild(rightIconEl);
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
    const on = !!isLoading;
    btn.classList.toggle("is-loading", on);
    btn.setAttribute("aria-busy", on ? "true" : "false");
    btn.disabled = on || !!disabled;

    if (on) {
      showIcons(false);
      mountSpinner();
    } else {
      unmountSpinner();
      showIcons(true);
    }

    if (!text && !restBtnProps["aria-label"] && !restBtnProps.title) {
      btn.setAttribute("aria-label", on ? "Loading" : "Button");
    }
  };

  return btn;
}
