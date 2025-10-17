import { PriorityTag } from "../../components/elements/priority-tag";
import {
  buildingIcon,
  clockIcon,
  giftIcon,
  tvIcon,
} from "../../components/icons";
import { events } from "../../data/dashboard";
import { formatDateTime } from "../../utils/formatters";

/**
 * @param {typeof events[0]} props
 * @param {boolean} [props.mini]
 * @returns {HTMLDivElement}
 */

export function EventItem({ title, date, type, mini, priority }) {
  const container = document.createElement("div");
  container.className = "event-item " + `event-type-${type}`;

  const eventTitleBox = document.createElement("div");
  eventTitleBox.className = "flex items-center mb-3";

  if (!mini) {
    const eventIcon = document.createElement("span");
    eventIcon.className = "event-item-icon flex items-center";
    eventIcon.style.paddingRight = "12px";
    if (type == "meeting") {
      eventIcon.innerHTML = buildingIcon;
    } else if (type == "party") {
      eventIcon.innerHTML = giftIcon;
    } else {
      eventIcon.innerHTML = tvIcon;
    }

    eventTitleBox.appendChild(eventIcon);
  }

  const eventTitle = document.createElement("h5");
  eventTitle.textContent = title;
  eventTitleBox.appendChild(eventTitle);

  const eventDate = document.createElement("p");
  eventDate.textContent = formatDateTime(date);

  const eventDuration = document.createElement("div");
  eventDuration.className = "event-duration flex items-center";

  const time = document.createElement("time");
  time.textContent = "4h";

  const timeIcon = document.createElement("span");
  timeIcon.ariaLabel = "event duration time";
  timeIcon.className = "flex items-center";
  timeIcon.innerHTML = clockIcon;

  eventDuration.append(timeIcon, time);

  const left = document.createElement("div");
  left.className = "event-item-left";
  left.append(eventTitleBox, eventDate);

  const right = document.createElement("div");
  right.className = "event-item-right";
  right.append(PriorityTag({ priority, hideLabel: true }), eventDuration);

  container.append(left, right);

  return container;
}
