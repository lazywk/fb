import { b } from "../../utils/component-builder.js";

export function Img({
  src,
  width = 40,
  alt = "",
  height = 40,
  className = "",
}) {
  return b("img", { src, width, alt, height, className });
}
