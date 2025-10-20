import Link from "../../components/ui/link";
import { projects } from "../../data/project";

/**
 * @param {typeof projects[0]} props
 * @returns @HTMLLIElement
 */

const ProjectListItem = ({ name, id, project_id }) => {
  const container = document.createElement("li");
  container.className = "menu-item";

  const item = document.createElement("div");
  item.className = "menu-link project-link flex flex-col";

  const text = document.createElement("p");
  text.ariaLabel = name;
  text.textContent = name;
  text.className = "project-name";

  const prId = document.createElement("p");
  prId.ariaLabel = project_id;
  prId.textContent = project_id;
  prId.className = "project-id";

  item.append(prId, text);

  const finalLink = Link({
    to: "/app/projects/" + id,
    text: item,
    className: "menu-link-anchor",
    children: item,
  });

  container.appendChild(finalLink);

  return container;
};

export { ProjectListItem };
