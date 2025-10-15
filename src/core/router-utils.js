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
    events: () => import("../pages/events.js"),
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
  "#/app/dashboard/events": lazyImport("events", "EventsPage"),
};

export { routes };
