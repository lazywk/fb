import { logout } from "../../utils/auth";
import { logoutIcon } from "./data";

const SidebarBottom = () => {
  const content = document.createElement("div");
  content.className = "sidebar-bottom";

  const coverImg = document.createElement("img");
  coverImg.src = "/assets/support.png";

  const logoutButton = document.createElement("button");
  logoutButton.className = "sidebar-logout-btn";
  logoutButton.onclick = logout;

  const logoutText = document.createElement("span");
  logoutText.textContent = "Logout";

  logoutButton.innerHTML = logoutIcon;
  logoutButton.appendChild(logoutText);

  content.append(coverImg, logoutButton);
  // content.append(logoutButton);
  return content;
};

export { SidebarBottom };
