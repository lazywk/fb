import { Card } from "../components/ui/card";
import { ProjectsList } from "../views/projects/project-list";
import { ProjectsHeader } from "../views/projects/projects-header";
import { Tasks } from "../views/projects/tasks";

export function ProjectsPage() {
  const container = document.createElement("div");
  container.className = "dashboard-page";

  const content = document.createElement("section");
  content.className = "projects-content grid grid-cols-4 mb-4";

  content.append(Card(ProjectsList()), Tasks());

  container.append(ProjectsHeader(), content);

  return container;
}
