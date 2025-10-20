import { projects } from "../../data/project";
import { ProjectListItem } from "./project-list-item";

export function ProjectsList() {
  const hash = window.location.hash;
  const container = document.createElement("div");
  container.className = "projects-list";

  const heading = document.createElement("h3");
  heading.className = 'projects-heading'
  heading.textContent = "Current Projects";

  const list = document.createElement("ol");
  list.className = "flex flex-col gap-4";

  list.append(
    ...projects.map((el) => {
      const projectItem = ProjectListItem(el);
      projectItem.dataset.key = el.id;
      projectItem.dataset.active = hash.endsWith(`projects/${el.id}`);
      return projectItem;
    })
  );

  container.append(heading, list);

  return container;
}
