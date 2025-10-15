import { PageHeader } from "../../components/shared/page-header";

export function DashboardHeader() {
  const container = document.createElement("div");
  container.className = "dashboard-header";

  const welcome = document.createElement("p");
  welcome.textContent = "Welcome back, Evan!";

  const datepicker = document.createElement("p");
  datepicker.className = "datepicker";
  datepicker.textContent = "Nov 16, 2020 - Dec 16, 2020";

  const filter = PageHeader({
    pageTitle: "Dashboard",
    right: [datepicker],
  });

  container.append(welcome, filter);

  return container;
}
