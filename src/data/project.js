import { employeesData } from "./employee";

export const projects = [
  {
    id: 1,
    project_id: "PN0001265",
    name: "Medical App (iOS native)",
    logo: "project-1.png",
    created_at: "12-09-2020",
    priority: "medium",
    all_tasks: 34,
    active_tasks: 13,
    assignees: employeesData.slice(0, 5),
  },
  {
    id: 2,
    project_id: "PN0001221",
    name: "Food Delivery Service",
    logo: "project-2.png",
    created_at: "10-09-2020",
    priority: "medium",
    all_tasks: 50,
    active_tasks: 24,
    assignees: employeesData.slice(2, 5),
  },
  {
    id: 3,
    project_id: "PN0001290",
    name: "Food Delivery Service",
    logo: "project-3.png",
    created_at: "28-05-2020",
    priority: "low",
    all_tasks: 23,
    active_tasks: 20,
    assignees: employeesData,
  },
];
