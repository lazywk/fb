/**
 *
 * @param {keyof HTMLElementTagNameMap} tag
 * @param {Partial<HTMLElement>} props
 * @param  {...any} children
 * @returns {HTMLElement}
 */

export function b(tag, props = {}, ...children) {
  const el = document.createElement(tag);

  for (const [attr, v] of Object.entries(props)) {
    if (v == null) continue;

    if (attr.startsWith("on") && typeof v === "function") {
      el.addEventListener(attr.slice(2).toLowerCase(), v);
      continue;
    }

    if (attr === "style" && v && typeof v === "object") {
      for (const [k, sv] of Object.entries(v)) {
        el.style[k] = sv;
      }
      continue;
    }

    if (attr in el) {
      el[attr] = v;
    } else {
      el.setAttribute(attr, String(v));
    }
  }

  const append = (node) => {
    if (node == null || node === false) return;
    if (Array.isArray(node)) {
      node.forEach(append);
    } else if (node instanceof Node) {
      el.appendChild(node);
    } else {
      el.appendChild(document.createTextNode(String(node)));
    }
  };
  children.forEach(append);

  return el;
}
