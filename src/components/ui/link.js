import { b } from "../../utils/component-builder.js";

/**
 * @param {Partial<HTMLAnchorElement>} [props]
 * @param {string} [props.to]
 * @param {string} [props.text]
 * @param {Partial<HTMLAnchorElement>} [props.linkProps]
 */
export default function Link({ to = "/", text = "", ...linkProps } = {}) {
  let href = to;
  if (to.startsWith("/")) {
    href = `#${to}`;
  } else if (!/^https?:\/\//.test(to)) {
    const currentHash = window.location.hash.replace(/\/$/, "");
    href = `${currentHash}/${to.replace(/^\//, "")}`;
  }

  const classes = ["link", linkProps.className].filter(Boolean).join(" ");

  const isExternal = /^https?:\/\//.test(to);

  const a = b(
    "a",
    {
      className: classes,
      href,
      ...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {}),
      // ...linkProps,
    },
    text
  );

  if (!text && !a.getAttribute("aria-label")) {
    const fallback = linkProps.title || to;
    a.setAttribute("aria-label", fallback);
  }

  return a;
}
