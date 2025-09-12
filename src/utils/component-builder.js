export function b(tag, props = {}, ...children) {
  const component = document.createElement(tag);
  for (const [attr, v] of Object.entries(props)) {
    if (attr.startsWith("on") && typeof v === "function") {
      component.addEventListener(attr.slice(2).toLowerCase(), v);
    } else if (attr in component) {
      component[attr] = v;
    } else {
      component.setAttribute(attr, v);
    }
  }

  children.forEach((c) =>
    component.appendChild(c instanceof Node ? c : document.createTextNode(c))
  );

  return component;
}
