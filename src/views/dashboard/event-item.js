import { clockIcon, statusArrow } from "../../components/icons";
import { events } from "../../data/dashboard";

/**
 * @param {typeof events[0]} props
 * @returns {HTMLDivElement}
 */

export function EventItem({ title, date, type }) {
  const container = document.createElement("div");
  container.className = "event-item " + `event-type-${type}`;

  const eventTitle = document.createElement("h5");
  eventTitle.textContent = title;

  const eventDate = document.createElement("p");
  eventDate.textContent = date;

  const statusTag = document.createElement("span");
  statusTag.innerHTML = statusArrow;
  statusTag.style.color = "#FFBD21";
  statusTag.style.marginRight = "3px";

  const eventDuration = document.createElement("div");
  eventDuration.className = "event-duration flex items-center";

  const time = document.createElement("time");
  time.textContent = "4h";

  const timeIcon = document.createElement("span");
  timeIcon.ariaLabel = "evend duration time";
  timeIcon.className = "flex items-center";
  timeIcon.innerHTML = clockIcon;

  eventDuration.append(timeIcon, time);

  const left = document.createElement("div");
  left.className = "event-item-left";
  left.append(eventTitle, eventDate);

  const right = document.createElement("div");
  right.className = "event-item-right";
  right.append(statusTag, eventDuration);

  container.append(left, right);

  return container;
}
