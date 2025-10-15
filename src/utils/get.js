import { events } from "../data/dashboard";

export const getNearestEvents = () => {
  return events.slice(0, 3);
};
