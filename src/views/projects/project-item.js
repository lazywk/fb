import { projects } from "../../data/project";
import { b } from "../../utils/component-builder";
import { Img } from "../../components/elements/img";
import { calandarIcon } from "../../components/icons";
import { PriorityTag } from "../../components/elements/priority-tag";
import { AvatarGroup } from "../../components/ui/avatar-group";
import { formatDate } from "../../utils/formatters";

/**
 * @param {typeof projects[0]} props
 * @param {boolean} [props.mini]
 * @returns {HTMLDivElement}
 */

export function ProjectItem(props) {
  const container = document.createElement("div");
  container.className = "project-item grid grid-cols-2";

  const info = document.createElement("div");
  info.className = "project-info";
  const data = document.createElement("div");
  data.className = "project-data";

  const icon = document.createElement("span");
  icon.className = "flex items-center";
  icon.innerHTML = calandarIcon;

  info.append(
    b(
      "div",
      { className: "project-info-top flex items-center gap-8" },
      Img({ src: `/assets/${props.logo}`, className: "project-logo" }),
      b(
        "div",
        { className: "project-info-bottom" },
        b("span", { className: "project-id" }, props.project_id),
        b("h6", { className: "project-name" }, props.name)
      )
    ),
    b(
      "div",
      { className: "project-info-bottom flex items-center justify-between" },
      b(
        "div",
        { className: "project-info-date flex items-center gap-2" },
        b("span", { className: "calandar-icon" }, icon),
        b(
          "p",
          { className: "project-date" },
          `Created ${formatDate(props.created_at)}`
        )
      ),
      b(
        "span",
        { className: "project-priority" },
        PriorityTag({ priority: props.priority })
      )
    )
  );

  data.append(
    b("p", { className: "project-data-title pt-2 pb-3" }, "Project Data"),
    b(
      "div",
      { className: "project-data-bottom flex justify-between" },
      b(
        "div",
        { className: "project-data-subitem flex flex-col gap-1" },
        b("span", { className: "calandar-sublabel" }, "All tasks"),
        b("p", { className: "project-tasks-count" }, props.all_tasks)
      ),
      b(
        "div",
        { className: "project-data-subitem flex flex-col gap-1" },
        b("span", { className: "calandar-sublabel" }, "Active tasks"),
        b("p", { className: "project-tasks-count" }, props.active_tasks)
      ),
      b(
        "div",
        { className: "project-data-subitem flex flex-col gap-1" },
        b("span", { className: "calandar-sublabel" }, "Assignees"),
        b(
          "p",
          { className: "project-tasks-count" },
          AvatarGroup({
            users: props.assignees?.map((usr) => ({
              id: usr.id,
              photo: `/assets/${usr.photo}`,
            })),
          })
        )
      )
    )
  );

  container.append(info, data);

  return container;
}
