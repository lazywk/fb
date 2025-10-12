import { SidebarBottom } from "./sidebar-bottom";
import { SidebarHeader } from "./sidebar-header";
import { SidebarMenu } from "./sidebar-menu";

const AppSidebar = () => {
  const sidebar = document.createElement("div");
  const container = document.createElement("div");

  sidebar.classList.add("sidebar");
  container.classList.add("sidebar-container");

  const fragment = document.createDocumentFragment();

  fragment.appendChild(SidebarHeader());
  fragment.appendChild(SidebarMenu());
  fragment.appendChild(SidebarBottom());

  container.appendChild(fragment);
  sidebar.appendChild(container);

  return sidebar;
};

export default AppSidebar;
