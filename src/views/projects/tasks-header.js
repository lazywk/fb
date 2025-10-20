import Button from "../../components/ui/button";

const taskViews = ["list", "kanban", "calendar"];

const TasksHeader = () => {
  const container = document.createElement("div");
  container.className = "flex items-center justify-between";

  const title = document.createElement("h4");
  title.textContent = "Tasks";
  title.className = "page-header-title";

  const center = document.createElement("div");
  center.className = "page-header-center-box";
  center.append(
    ...taskViews.map((view) => Button({ text: view, variant: "outlined" }))
  );

  const right = document.createElement("div");
  right.className = "page-header-right-box";
  right.appendChild(Button({ text: "filter" }));

  container.append(title, center, right);

  return container;
};

export { TasksHeader };
