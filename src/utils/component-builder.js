export function b(tag, props = {}, ...children) {
  const el = document.createElement(tag);

  // 1) Props
  for (const [attr, v] of Object.entries(props)) {
    if (v == null) continue; // undefined/null props'ni qo'ymaymiz

    if (attr.startsWith("on") && typeof v === "function") {
      // onClick, onSubmit va hok.
      el.addEventListener(attr.slice(2).toLowerCase(), v);
      continue;
    }

    // style: object bo'lsa, merge qilamiz (ixtiyoriy qulaylik)
    if (attr === "style" && v && typeof v === "object") {
      for (const [k, sv] of Object.entries(v)) {
        el.style[k] = sv;
      }
      continue;
    }

    // className: DOM property
    if (attr in el) {
      el[attr] = v;
    } else {
      // data-*/aria-* kabi atributlar
      el.setAttribute(attr, String(v));
    }
  }

  // 2) Children — falsy'larni (null/undefined/false) SKIP qilamiz
  const append = (node) => {
    if (node == null || node === false) return; // SKIP
    if (Array.isArray(node)) {
      node.forEach(append);
    } else if (node instanceof Node) {
      el.appendChild(node);
    } else {
      // string/number/boshqa primitive — text node
      el.appendChild(document.createTextNode(String(node)));
    }
  };
  children.forEach(append);

  return el;
}
