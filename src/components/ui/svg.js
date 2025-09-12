export async function SVG(path, { className } = {}) {
  const res = await fetch(path);
  const svgText = await res.text();

  const template = document.createElement("template");
  template.innerHTML = svgText.trim();
  const svgEl = template.content.firstChild;

  if (className) svgEl.classList.add(className);
  return svgEl;
}
