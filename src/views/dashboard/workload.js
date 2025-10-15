import { EmployeeMiniCard } from "../employees/employee-mini-card";
import { SeactionHeader } from "./section-header";

export function DashboardWorkload() {
  const container = document.createDocumentFragment()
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

const employeesData = [
  {
    id: 1,
    full_name: "Shawn Stone",
    photo: "user-1.png",
    job: "UI/UX Designer",
    level: "middle",
    progress: 77,
  },
  {
    id: 2,
    full_name: "Randy Delgado",
    photo: "user-1.png",
    job: "UI/UX Designer",
    level: "junior",
    progress: 60,
  },
  {
    id: 3,
    full_name: "Emily Tyler",
    photo: "user-1.png",
    job: "Copywriter",
    level: "middle",
    progress: 77,
  },
  {
    id: 4,
    full_name: "Louis Castro",
    photo: "user-1.png",
    job: "Copywriter",
    level: "senior",
    progress: 100,
  },
  {
    id: 5,
    full_name: "Blake Silva",
    photo: "user-1.png",
    job: "IOS Developer",
    level: "senior",
    progress: 72,
  },
  {
    id: 6,
    full_name: "Joel Phillips",
    photo: "user-1.png",
    job: "UI/UX Designer",
    level: "middle",
    progress: 77,
  },
  {
    id: 7,
    full_name: "Wayne Marsh",
    photo: "user-1.png",
    job: "Copywriter",
    level: "junior",
    progress: 50,
  },
  {
    id: 8,
    full_name: "Oscar Holloway",
    photo: "user-1.png",
    job: "UI/UX Designer",
    level: "middle",
    progress: 77,
  },
];
