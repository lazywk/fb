import { SeactionHeader } from "./section-header";

export function DashboardProjects() {
  const container = document.createElement("div");
  container.className = "dashboard-projects";

  container.appendChild(
    SeactionHeader({
      title: "Projects",
      href: "/projects",
    })
  );

  return container;
}
