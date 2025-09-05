import { b } from "../../utils/component-builder.js";

export default function Link({ to = "/", text = "", ...linkProps } = {}) {
  const a = b(
    "a",
    {
      className: `link ${linkProps.className}`,
      href: to.startsWith("/") ? `#${to}` : `${window.location.hash}/${to}`,
      ...linkProps,
    },
    text
  );

  return a;
}
