import { menuItems } from "./data";
import { SidebarMenuItem } from "./sidebar-item";

const SidebarMenu = () => {
  const hash = window.location.hash;

  const nav = document.createElement("nav");
  const list = document.createElement("ol");
  list.className = "menu-list";

  const menuFragment = document.createDocumentFragment();

  menuItems.forEach((element) => {
    const menuItem = SidebarMenuItem(element);
    menuItem.dataset.path = element.path;
    menuItem.dataset.active = hash.endsWith(element.path);

    menuFragment.appendChild(menuItem);
  });

  list.appendChild(menuFragment);
  nav.appendChild(list);

  return nav;
};

export { SidebarMenu };
