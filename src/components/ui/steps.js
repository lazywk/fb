import { b } from "../../utils/component-builder.js";

/**
 * @param {{
 *   steps: Array<string>,
 *   activeIndex: number
 * }} props
 */

export default function Steps({ steps = [], activeIndex }) {
  const root = b("ol", { className: "steps" });

  steps.forEach((s, i) => {
    root.appendChild(
      b(
        "li",
        {
          className: `step-item ${activeIndex >= i ? "active" : ""}`,
        },
        b("span", { className: "step-item-circle" }, ""),
        b("span", { className: "step-item-label" }, s)
      )
    );
  });

  return root;
}
