import { SeactionHeader } from "./section-header";

export function Activities() {
  const container = document.createElement("div");

  container.appendChild(SeactionHeader({ title: "Activity Stream" }));

  return container;
}
