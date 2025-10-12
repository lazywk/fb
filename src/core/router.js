import AppSidebar from "../components/sidebar/index.js";
import { onAfterRouterChange } from "../utils/router.js";

function lazyImport(path, exportName) {
  const modules = {
    "auth/welcome": () => import("../pages/auth/welcome.js"),
    "auth/sign-in": () => import("../pages/auth/sign-in.js"),
    "auth/signup": () => import("../pages/auth/signup.js"),
    "auth/about": () => import("../pages/auth/about.js"),
    "auth/company": () => import("../pages/auth/company.js"),
    "auth/invites": () => import("../pages/auth/invites.js"),

    dashboard: () => import("../pages/dashboard.js"),
    projects: () => import("../pages/projects.js"),
    calendar: () => import("../pages/calendar.js"),
    vacations: () => import("../pages/vacations.js"),
    employees: () => import("../pages/employees.js"),
    messenger: () => import("../pages/messenger.js"),
    "info-portal": () => import("../pages/info-portal.js"),
  };

  const importer = modules[path];
  if (!importer) {
    throw new Error(`Unknown import path: ${path}`);
  }

  return () => importer().then((m) => m[exportName]);
}

const routes = {
  "#/": lazyImport("auth/welcome", "WelcomePage"),
  "#/auth/sign-in": lazyImport("auth/sign-in", "SignInPage"),
  "#/auth/sign-up": lazyImport("auth/signup", "SignUpPage"),
  "#/auth/about": lazyImport("auth/about", "TellAboutPage"),
  "#/auth/company": lazyImport("auth/company", "TellCompanyPage"),
  "#/auth/invite": lazyImport("auth/invites", "InviteMembersPage"),

  "#/app/dashboard": lazyImport("dashboard", "DashboardPage"),
  "#/app/projects": lazyImport("projects", "ProjectsPage"),
  "#/app/calendar": lazyImport("calendar", "CalendarPage"),
  "#/app/vacations": lazyImport("vacations", "VacationsPage"),
  "#/app/employees": lazyImport("employees", "EmployeesPage"),
  "#/app/messenger": lazyImport("messenger", "MessengerPage"),
  "#/app/info-portal": lazyImport("info-portal", "InfoPortalPage"),
};

export function initRouter(app) {
  const container = document.createElement("div");
  container.className = "sidebar-layout";

  const sidebar = AppSidebar();
  const main = document.createElement("div");
  main.className = "main-content";

  container.appendChild(main);
  app.appendChild(container);

  async function loadRoute() {
    const path = window.location.hash || "#/";
    const loader = routes[path];

    main.innerHTML = "";

    if (path.startsWith("#/app")) {
      if (!container.contains(sidebar)) {
        container.insertBefore(sidebar, main);
      }
    } else {
      if (container.contains(sidebar)) {
        sidebar.remove();
      }
    }

    if (loader) {
      try {
        const PageComponent = await loader();
        const page =
          typeof PageComponent === "function" ? PageComponent() : PageComponent;

        main.appendChild(page);

        // after router change
        onAfterRouterChange(path);
      } catch (err) {
        main.innerHTML = "<h2>500 - Page Not Loaded</h2>";
        console.error(err);
      }
    } else {
      main.innerHTML = "<h2>404 - Page Not Found</h2>";
    }
  }

  window.addEventListener("hashchange", loadRoute);
  loadRoute();
}
