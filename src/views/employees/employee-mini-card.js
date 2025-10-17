/**
 * @param {{
 * id: number
 * full_name: string
 * job: string
 * level: string
 * photo: string
 * progress: number
 * }} props
 * @returns {HTMLDivElement}
 */

const EmployeeMiniCard = ({ id, full_name, job, level, photo, progress }) => {
  const card = document.createElement("div");
  card.className = "employee-mini-card";
  card.dataset.user = id;

  let percent = 100 - progress;

  const circle = document.createElement("div");
  const avaContainer = document.createElement("div");
  circle.className = "circle-progress";
  avaContainer.className = "circle-progress-inner";

  circle.style.background = `conic-gradient(#7D859234 ${
    percent * 3.6
  }deg, #3F8CFF 0deg)`;

  const ava = document.createElement("img");
  ava.src = `/assets/${photo}`;
  ava.width = 50;
  ava.height = 50;
  avaContainer.appendChild(ava);
  circle.appendChild(avaContainer);

  const fullName = document.createElement("h4");
  fullName.textContent = full_name;

  const jobEl = document.createElement("p");
  jobEl.textContent = job;

  const levelBadge = document.createElement("span");
  levelBadge.textContent = level;

  card.append(circle, fullName, jobEl, levelBadge);

  return card;
};

export { EmployeeMiniCard };
