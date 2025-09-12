import { RegisterLayout } from "../../components/layout/register-layout.js";
import Button from "../../components/ui/button.js";
import { Input } from "../../components/ui/input.js";
import { b } from "../../utils/component-builder.js";

const state = { phone: "", email: "", password: "", country: "1", otp: "" };

export function InviteMembers() {
  const content = b("div");

  function buildForm() {
    const emailInput = Input({
      type: "email",
      value: state.email,
      label: "Member’s Email",
      placeholder: "memberemail@gmail.com",
      name: "email",
      onInput: (v, e) => {
        state.email = v.trim().toLowerCase();
        e.target.value = state.email;
      },
    });

    const img = b("img", {
      src: "/src/assets/plus-icon.svg",
      width: 12,
    });

    const form = b(
      "form",
      {
        className: "px-3 register-form",
        onSubmit: (e) => {
          e.preventDefault();
          console.log("submitted state: ", state);
        },
      },
      emailInput,
      Button({
        text: "Add another Member",
        type: "button",
        className: "add-member-btn",
        icon: img,
      })
    );

    return form;
  }

  function render() {
    content.innerHTML = "";
    content.append(buildForm());
  }

  render();
  return RegisterLayout({ content });
}
