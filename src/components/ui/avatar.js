/**
 *
 * @param {Partial<HTMLImageElement>} props
 * @returns {HTMLImageElement}
 */

const Avatar = (
  { className, width = 24, height = 24, ...props } = {
    alt: "user avatar",
    laodig: "lazy",
  }
) => {
  const container = document.createElement("img");
  container.className = "avatar " + (props?.className ?? "");

  for (const [k, v] of Object.entries(props)) {
    container.setAttribute(k, v);
  }

  container.width = width;
  container.height = height;

  return container;
};

export { Avatar };
