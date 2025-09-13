import Button from "../../components/ui/button.js";
import { logout } from "../../utils/auth.js";
import { b } from "../../utils/component-builder.js";

export function Dashboard() {
  const btn = Button({
    text: "logout",
    onclick: logout,
  });
  return b("div", {}, "dashboard page", btn);
}
