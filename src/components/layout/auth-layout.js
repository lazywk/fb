import { b } from "../../utils/component-builder.js";

export function AuthLayout({ content }) {
  const wrapper = b("div", { className: "auth-layout" }, content);

  return wrapper;
}
