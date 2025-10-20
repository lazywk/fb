import { PageHeader } from "../../components/shared/page-header";
import Button from "../../components/ui/button";

export function ProjectsHeader() {
  const container = document.createElement("div");
  container.className = "projects-header";

  const button = Button({ text: "Add Project" });

  container.appendChild(
    PageHeader({
      pageTitle: "Projects",
      right: [button],
    })
  );

  return container;
}
