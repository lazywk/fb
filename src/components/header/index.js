import { Input } from "../ui/input";
import { UserDropdown } from "./user-dropdown";

const Header = () => {
  const fragment = document.createDocumentFragment();

  const left = Input({
    type: "search",
    placeholder: "Search",
    className: "header-search-input",
    wrapperClassName: "header-search-wrapper",
  });

  const dropdown = UserDropdown();

  const right = document.createElement("div");
  right.className = "header-right";

  const svg = document.createElement("span");
  svg.className = "header-notification";
  svg.innerHTML = ringIcon;

  right.append(svg, dropdown);
  fragment.append(left, right);

  const container = document.createElement("header");
  container.className = "header";
  container.appendChild(fragment);

  console.log("rendered: Header");
  return container;
};

export { Header };

const ringIcon = `
  <svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M11.5567 17.1035C12.3273 17.1035 12.8083 17.9379 12.4219 18.6045C11.9211 19.468 10.9983 19.9999 10.0001 20C9.00172 20 8.07811 19.4681 7.57721 18.6045C7.21031 17.9713 7.62617 17.1864 8.32916 17.1094L8.44244 17.1035H11.5567ZM10.0001 0C13.951 0.000191896 17.1688 3.13996 17.296 7.06055L17.2999 7.30078V11.8018C17.2999 12.6914 17.9826 13.4215 18.8526 13.4961L19.1329 13.5098C20.2441 13.629 20.2866 15.2406 19.2608 15.4746L19.1329 15.4951L19.0001 15.502H1.00006L0.866272 15.4951C-0.289116 15.3709 -0.289109 13.634 0.866272 13.5098L1.14655 13.4961C1.9683 13.4258 2.62318 12.7703 2.69342 11.9482L2.69928 11.8018V7.30078C2.69946 3.26868 5.96845 0 10.0001 0ZM10.0001 2C7.14617 2 4.81873 4.25657 4.70416 7.08301L4.69928 7.30078V11.8018C4.69928 12.3103 4.59679 12.7952 4.41119 13.2363L4.31158 13.4531L4.28424 13.502H15.7139L15.6876 13.4531C15.5037 13.085 15.3793 12.6813 15.3272 12.2559L15.3047 11.998L15.2999 11.8018V7.30078C15.2997 4.37329 12.9269 2.0002 10.0001 2Z"
    fill="#0A1629"
  />
</svg>
`;
