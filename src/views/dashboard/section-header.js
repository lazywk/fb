import { chevronRight } from "../../components/icons";

/**
 * @param {Object} props
 * @param {string} [props.title]
 * @param {string} [props.href]
 * @returns {HTMLDivElement}
 */

export function SeactionHeader({ title, href }) {
  const container = document.createElement("div");
  container.className = "section-header flex items-center justify-between";

  const sectionTitle = document.createElement("h3");
  sectionTitle.textContent = title;

  const detailBtn = document.createElement("div");
  detailBtn.className = "flex items-center section-header-link";

  const linkIcon = document.createElement("div");

  if (href) {
    const detailLink = document.createElement("a");

    detailLink.href = `/#/app${href}`;
    detailLink.textContent = "View all";
    linkIcon.innerHTML = chevronRight;
    detailBtn.append(detailLink, linkIcon);
  }

  container.append(sectionTitle, detailBtn);

  return container;
}
