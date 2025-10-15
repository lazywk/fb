import { PageHeader } from "../components/shared/page-header";
import Button from "../components/ui/button";
import { Card } from "../components/ui/card";
import { events } from "../data/dashboard";
import { EventItem } from "../views/dashboard/event-item";

export function EventsPage() {
  const container = document.createElement("div");
  container.className = "events-page";

  const header = PageHeader({
    pageTitle: "Nearest events",
    right: [Button({ text: "Add event" })],
    backText: "Back to Dashboard",
  });

  const list = document.createElement("ol");
  list.className = "event-list";

  list.append(...events.map((event) => Card(EventItem(event))));

  container.append(header, list);

  return container;
}
