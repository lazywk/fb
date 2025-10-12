import { Logo } from "../elements/logo";

const SidebarHeader = () => {
  const content = document.createElement("div");
  content.className = "sidebar-header"
  content.appendChild(Logo({ size: 50, color: "white" }));

  return content;
};

export { SidebarHeader };
