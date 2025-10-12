import { RegisterLayout } from "../../components/layout/register-layout.js";
import Button from "../../components/ui/button.js";
import { Input } from "../../components/ui/input.js";
import { getLocalData } from "../../utils/auth.js";
import { b } from "../../utils/component-builder.js";
import { toast } from "../../utils/show-toast.js";

export function InviteMembersPage() {
  const content = b("div");

  const state = getLocalData("invite") ?? [];

  let fileds = {
    email: "",
  };

  function buildForm() {
    const emailInput = Input({
      type: "email",
      value: fileds.email,
      label: "Member’s Email",
      placeholder: "memberemail@gmail.com",
      name: "email",
      onInput: (v, e) => {
        fileds.email = v.trim().toLowerCase();
        e.target.value = fileds.email;
      },
    });

    const img = b("img", {
      src: "/assets/plus-icon.svg",
      width: 12,
    });
    console.log(state);
    

    function renderMembers() {
      const list = form.querySelector(".invited-members-list");
      list.innerHTML = "";
      state?.forEach((usr) => {
        const usrItem = b(
          "div",
          { className: "invited-member-item" },
          b("p", { className: "member-email" }, usr),
          b(
            "span",
            {
              className: "remove-member-icon",
              onClick: () => {
                state.members = state?.filter((s) => s !== usr);
                renderMembers();
              },
            },
            "Cancel"
          )
        );
        list.appendChild(usrItem);
      });
    }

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
      b("div", { className: "invited-members-list" }),
      Button({
        text: "Add another Member",
        type: "button",
        className: "add-member-btn",
        icon: img,
        onClick: () => {
          if (!state.includes(fileds.email)) {
            state.push(fileds.email);
          } else {
            toast.success("Member already invited");
          }
          emailInput.setValue("");
          renderMembers();
        },
      })
    );
    renderMembers();

    return form;
  }

  function render() {
    content.innerHTML = "";
    content.append(buildForm());
  }

  render();
  return RegisterLayout({
    content,
    state: {
      key: "invite",
      values: state,
    },
  });
}
