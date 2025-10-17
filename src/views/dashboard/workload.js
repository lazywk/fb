import { employeesData } from "../../data/employee";
import { EmployeeMiniCard } from "../employees/employee-mini-card";
import { SeactionHeader } from "./section-header";

export function DashboardWorkload() {
  const container = document.createDocumentFragment();
  // container.className = "dashboard-workload";

  container.appendChild(
    SeactionHeader({
      title: "Worklaod",
      href: "/employees",
    })
  );

  const employees = document.createElement("div");
  employees.className = "dashbaord-employees grid grid-cols-4";

  employees.append(...employeesData?.map((emp) => EmployeeMiniCard(emp)));

  container.appendChild(employees);
  return container;
}
