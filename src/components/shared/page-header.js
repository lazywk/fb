/**
 * @param {Object} props
 * @param {string} [props.pageTitle]
 * @param {Node[]} [props.right]
 * @param {Node[]} [props.center]
 * @param {string} [props.backText]
 * @returns {HTMLDivElement}
 */

import { Router } from "../../hooks/router";
import { arrowLeft } from "../icons";

const PageHeader = ({
  pageTitle = "PageTitle",
  backText = undefined,
  right = [],
  center = [],
}) => {
  const container = document.createElement("div");
  container.className = "page-header";
  let gridItems = 1;

  const mainContent = document.createElement("div");
  mainContent.className = "page-header-content";

  container.appendChild(mainContent);

  if (backText) {
    const back = document.createElement("button");
    back.className = "page-header-back";

    const backIcon = document.createElement("span");
    const backLabel = document.createElement("span");

    backIcon.innerHTML = arrowLeft;
    backLabel.textContent = backText;

    back.onclick = Router.back;

    back.append(backIcon, backLabel);

    container.insertBefore(back, mainContent);
  }

  const title = document.createElement("h2");
  title.textContent = pageTitle;
  title.className = "page-header-title";

  mainContent.appendChild(title);

  if (center.length) {
    const fr = document.createElement("div");
    fr.className = "page-header-center-box";
    fr.append(...center);
    mainContent.appendChild(fr);
    gridItems += 1;
  }

  if (right.length) {
    const fr = document.createElement("div");
    fr.className = "page-header-right-box";
    fr.append(...right);
    mainContent.appendChild(fr);
    gridItems += 1;
  }

  mainContent.classList.add(`grid-cols-${gridItems}`);

  return container;
};

export { PageHeader };
