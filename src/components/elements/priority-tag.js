import { b } from "../../utils/component-builder";
import { statusArrow } from "../icons";

/**
 * @param {Object} props
 * @param {"medium" | "low"} [props.priority]
 * @param {boolean} [props.hideLabel]
 * @returns {HTMLDivElement}
 */

const PriorityTag = ({ priority, hideLabel = false }) => {
  const icon = b("span");
  icon.className = "flex items-center priority-icon";
  icon.innerHTML = statusArrow;

  const container = b(
    "div",
    { className: "priority-tag flex items-center gap-3 priority-" + priority },
    icon,
    !hideLabel ? b("span", {}, priority) : null
  );

  return container;
};

export { PriorityTag };
