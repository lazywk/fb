/**
 *
 * @param {Node} children
 * @param {Partial<HTMLDivElement>} props
 * @returns
 */

export function Card(children, props = {}) {
  const container = document.createElement("div");

  for (const [k, v] of Object.entries(props)) {
    container.setAttribute(k, v);
  }
  container.className = "card " + (props?.className ?? "");

  container.appendChild(children);

  return container;
}
