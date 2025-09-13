import { checkAuthentication } from "../utils/auth.js";
import { b } from "../utils/component-builder.js";

export function InitialPage() {
  checkAuthentication();

  return b("div", { className: "full-page-loader" });
}
