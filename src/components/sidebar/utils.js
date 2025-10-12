import { menuItemIcons } from "./data";

export const getMenuItemIcon = (iconKey = null) => {
  if (iconKey && menuItemIcons[iconKey]) {
    return menuItemIcons[iconKey];
  }

  return null;
};
