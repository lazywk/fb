import { SidebarLayout } from "../components/layout/sidebar-layout.js";

function lazyImport(path, exportName) {
  /*
      modules map ni dynamic yozmoqchi edim lekin bundler bilan muammo bo'lib qoldi
      dynamic import qilishda path va filename lar o'zgarib ketgani hisobiga
  */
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
  async function loadRoute() {
    const path = window.location.hash || "#/";
    app.innerHTML = "";

    const loader = routes[path];

    if (loader) {
      try {
        const PageComponent = await loader();
        const page =
          typeof PageComponent === "function" ? PageComponent() : PageComponent;

        const layout = path.startsWith("#/app")
          ? SidebarLayout({ content: page })
          : page;

        app.append(layout);
      } catch (err) {
        app.innerHTML = "<h2>500 - Page Not Loaded</h2>";
      }
    } else {
      app.innerHTML = "<h2>404 - Page Not Found</h2>";
    }
  }

  window.addEventListener("hashchange", loadRoute);
  loadRoute();
}
