import {
  getLocalData,
  login,
  loginSuccess,
  onboardingPaths,
  updateRegisterState,
} from "../../utils/auth.js";
import { b } from "../../utils/component-builder.js";
import { Logo } from "../elements/logo.js";
import Button from "../ui/button.js";
import Steps from "../ui/steps.js";
import { SVG } from "../ui/svg.js";

const registerSteps = [
  "Valid your phone",
  "Tell about yourself",
  "Tell about your company",
  "Invite Team Members",
];

export function RegisterLayout({ content, state }) {
  let activeIndex = -2;
  const hash = window.location.hash;
  if (hash.endsWith("/sign-up")) {
    activeIndex = -1;
  } else if (hash.endsWith("/about")) {
    activeIndex = 0;
  } else if (hash.endsWith("/company")) {
    activeIndex = 1;
  } else if (hash.endsWith("/invite")) {
    activeIndex = 2;
  }

  const leftCover = b(
    "div",
    { className: "register-cover w-full h-full p-5" },
    Logo({ size: 43 }),
    b(
      "h1",
      {
        className: "login-cover-text",
      },
      "Get started"
    ),
    b("div", { className: "register-stepper" })
  );

  const prevous = Button({
    text: "Prevous",
    variant: "outlined",
    className: "register-prevous",
    onClick: () => render(-1),
  });

  const next = Button({
    text: "Next Step",
    onClick: () => render(1),
  });

  SVG("/src/assets/arrow-right.svg").then((svgEl) => {
    prevous.prepend(svgEl.cloneNode(true));
    next.appendChild(svgEl.cloneNode(true));
  });

  const bottomNavigation = b(
    "div",
    { className: "bottom-navigation" },
    prevous,
    next
  );

  const wrapper = b(
    "div",
    { className: "register-layout" },
    b(
      "div",
      { className: "register-wrapper w-full h-full" },
      leftCover,
      b(
        "div",
        { className: "register-content" },
        b(
          "span",
          { className: "register-step-indicator text-primary font-md" },
          `Step ${activeIndex + 2}/4`
        ),
        b(
          "h2",
          { className: "mt-2 font-md" },
          registerSteps[activeIndex > -1 ? activeIndex + 1 : 0]
        ),
        b("div", { className: "pt-4 register-form-group" }, content),
        bottomNavigation
      )
    )
  );

  function render(to, isInit) {
    if (activeIndex == 3 && to > 0) {
      const loginData = getLocalData("sign-up");
      login({
        email: loginData?.email ?? "test@gmail.com",
        password: loginData?.password ?? "1234",
        rememberMe: true,
      }).then(() => loginSuccess());
    } else if (activeIndex == 0 && to < 0) {
      window.location.assign(`#/auth/sign-in`);
      return;
    }
    if (!isInit) {
      if (to > 0) {
        updateRegisterState(state);
      } else {
        localStorage.removeItem(onboardingPaths[activeIndex]);
      }
    }

    activeIndex += to;
    window.location.assign(`#/auth/${onboardingPaths[activeIndex]}`);
    const html = leftCover.querySelector(".register-stepper");
    html.innerHTML = "";
    html.append(
      Steps({
        steps: registerSteps,
        activeIndex,
      })
    );
  }

  render(1, true);

  return wrapper;
}
