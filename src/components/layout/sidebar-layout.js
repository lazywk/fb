import AppSidebar from "../sidebar";

export const SidebarLayout = ({ content }) => {
  const main = document.createElement("div");
  main.className = "main-content";
  main.appendChild(content);

  const container = document.createElement("div");
  container.appendChild(AppSidebar());
  container.appendChild(main);

  container.className = "sidebar-layout";

  return container;
};
