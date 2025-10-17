import { getNearestEvents } from "../../utils/get";
import { EventItem } from "./event-item";
import { SeactionHeader } from "./section-header";

export function DashboardNearestEvents() {
  const container = document.createElement("div");
  container.className = "dashboard-events";

  const list = document.createElement("ol");
  list.className = "dashboard-event-list";
  const events = getNearestEvents(3);

  list.append(...events.map((event) => EventItem({...event, mini: true})));

  container.append(
    SeactionHeader({
      title: "Nearest events",
      href: "/dashboard/events",
    }),
    list
  );

  container.appendChild(list);

  return container;
}
