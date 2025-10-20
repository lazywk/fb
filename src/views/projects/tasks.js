import { TasksHeader } from "./tasks-header";

export function Tasks() {
  const container = document.createElement("div");
  container.style.gridColumn = "2 / 5";
  container.style.backgroundColor = "white";

  const header = TasksHeader();

  container.appendChild(header);

  return container;
}
