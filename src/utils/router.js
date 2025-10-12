import { toggleNavigationActiveState } from "../components/sidebar/utils";

const onAfterRouterChange = (path) => {
  toggleNavigationActiveState(path?.replace("#/app/", ""));
};

export { onAfterRouterChange };
