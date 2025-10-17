import { projects } from "../../data/project";
import { ProjectItem } from "../projects/project-item";
import { SeactionHeader } from "./section-header";

export function DashboardProjects() {
  const container = document.createElement("div");
  container.className = "dashboard-projects";

  const projectList = document.createElement("div");
  projectList.className = "flex flex-col gap-10";

  projectList.append(...projects.map((pr) => ProjectItem(pr)));

  container.append(
    SeactionHeader({
      title: "Projects",
      href: "/projects",
    }),
    projectList
  );

  return container;
}
