import Link from "../ui/link";
import { getMenuItemIcon } from "./utils";

/**
 * @param {Object} props
 * @param {string} [props.label]
 * @param {string} [props.key]
 * @param {string} [props.path]
 * @returns @HTMLLIElement
 */

const SidebarMenuItem = ({ label, path, key }) => {
  const container = document.createElement("li");
  container.className = "menu-item";

  const item = document.createElement("div");
  item.className = "menu-link";
  const icnStr = getMenuItemIcon(key);

  if (icnStr) {
    const iconNode = document.createElement("span");
    iconNode.innerHTML = icnStr;
    iconNode.className = "menu-item-icon";
    item.appendChild(iconNode);
  }

  const text = document.createElement("p");
  text.ariaLabel = label;
  text.textContent = label;
  text.className = "menu-link-anchor";

  item.appendChild(text);

  const finalLink = Link({
    to: "/app" + path,
    text: item,
    className: "menu-link-anchor",
    children: item,
  });

  container.appendChild(finalLink);

  return container;
};

export { SidebarMenuItem };
