import { toggleNavigationActiveState } from "../components/sidebar/utils";

const onAfterRouterChange = (path) => {};

const onBeforeRouterChange = (path) => {
  toggleNavigationActiveState(path?.replace("#/app/", ""));
};

export { onAfterRouterChange, onBeforeRouterChange };
