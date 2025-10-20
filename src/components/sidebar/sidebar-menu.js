import { menuItems } from "./data";
import { SidebarMenuItem } from "./sidebar-item";

const SidebarMenu = () => {
  const hash = window.location.hash;

  const nav = document.createElement("nav");
  const list = document.createElement("ol");
  list.className = "menu-list";

  list.append(
    ...menuItems.map((el) => {
      const menuItem = SidebarMenuItem(el);
      menuItem.dataset.key = el.key;
      menuItem.dataset.active = hash.endsWith(el.path);

      return menuItem;
    })
  );

  nav.appendChild(list);

  return nav;
};

export { SidebarMenu };
