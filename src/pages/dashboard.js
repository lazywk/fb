import { Card } from "../components/ui/card";
import { Activities } from "../views/dashboard/activities";
import { DashboardNearestEvents } from "../views/dashboard/events";
import { DashboardHeader } from "../views/dashboard/header";
import { DashboardProjects } from "../views/dashboard/projects";
import { DashboardWorkload } from "../views/dashboard/workload";

export function DashboardPage() {
  const container = document.createElement("div");
  container.className = "dashboard-page";

  const worksection = document.createElement("section");
  worksection.className = "dashboard-work grid grid-cols-3 gap-3 mb-4";

  worksection.append(
    Card(DashboardWorkload(), { className: "dashboard-workload" }),
    Card(DashboardNearestEvents())
  );

  const projectSection = document.createElement("section");
  projectSection.className = "dashboard-work grid grid-cols-3 gap-3 mb-4";

  projectSection.append(DashboardProjects(), Card(Activities()));

  container.append(DashboardHeader(), worksection, projectSection);

  return container;
}
