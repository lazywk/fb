import { Header } from "../components/header/index.js";
import AppSidebar from "../components/sidebar/index.js";
import { toggleNavigationActiveState } from "../components/sidebar/utils.js";
import { isAuthenticated } from "../utils/auth.js";
import { onAfterRouterChange, onBeforeRouterChange } from "../utils/router.js";
import { routes } from "./router-utils.js";

export function initRouter(app) {
  const container = document.createElement("div");
  container.className = "sidebar-layout";

  let sidebar = null;
  let header = null;
  const isSignedIn = isAuthenticated();

  const pagelayout = document.createElement("div");
  const main = document.createElement("div");
  pagelayout.className = "page-layout no-scrollbar";
  main.className = "main-content";

  if (isSignedIn) {
    sidebar = AppSidebar();
    header = Header();
    main.classList.add("signed");
  } else main.classList.remove("signed");

  container.appendChild(pagelayout);
  app.appendChild(container);

  async function loadRoute() {
    const path = window.location.hash || "#/";
    const loader = routes[path];

    // before router change
    onBeforeRouterChange(path);

    main.innerHTML = "";

    if (path.startsWith("#/app")) {
      if (!container.contains(sidebar)) {
        pagelayout.appendChild(header);
        container.insertBefore(sidebar, pagelayout);
        toggleNavigationActiveState(path?.replace("#/app/", ""));
      }
    } else {
      if (container.contains(sidebar)) {
        sidebar.remove();
      }
    }
    pagelayout.appendChild(main);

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
