import { menuItemIcons } from "./data";

export const getMenuItemIcon = (iconKey = null) => {
  if (iconKey && menuItemIcons[iconKey]) {
    return menuItemIcons[iconKey];
  }

  return null;
};

export function toggleNavigationActiveState(hash) {
  const menuItems = document.querySelector(".menu-list");
  if (menuItems && menuItems.childNodes.length) {
    menuItems.childNodes.forEach((element) => {
      if (element.dataset.key?.startsWith(hash)) {
        element.dataset.active = true;
      } else element.dataset.active = false;
    });
  }
}
