import { events } from "../data/dashboard";

export const getNearestEvents = (maxEventsCount = 4) => {
  return events.slice(0, maxEventsCount);
};
