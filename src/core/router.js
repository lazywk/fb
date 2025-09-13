const routes = {
  "#/": () => import("../pages/auth/welcome.js").then((m) => m.WelcomePage),
  "#/auth/sign-in": () =>
    import("../pages/auth/sign-in.js").then((m) => m.SignInPage),
  "#/auth/sign-up": () =>
    import("../pages/auth/signup.js").then((m) => m.SignUpPage),
  "#/auth/about": () =>
    import("../pages/auth/about.js").then((m) => m.TellAbout),
  "#/auth/company": () =>
    import("../pages/auth/company.js").then((m) => m.TellCompany),
  "#/auth/invite": () =>
    import("../pages/auth/invites.js").then((m) => m.InviteMembers),
};

export function initRouter(app) {
  async function loadRoute() {
    const path = window.location.hash || "#/";

    app.innerHTML = "";

    const loader = routes[path];
    if (loader) {
      const PageComponent = await loader();
      app.appendChild(PageComponent());
    } else {
      app.innerHTML = "<h2>404 - Page Not Found</h2>";
    }
  }

  window.addEventListener("hashchange", loadRoute);
  loadRoute();
}
