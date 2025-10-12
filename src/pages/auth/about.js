import { RegisterLayout } from "../../components/layout/register-layout.js";
import RadioGroup from "../../components/ui/radio-group.js";
import Select from "../../components/ui/select.js";
import { getLocalData } from "../../utils/auth.js";
import { b } from "../../utils/component-builder.js";

const roleOptions = [
  { id: "1", name: "Business Owner" },
  { id: "2", name: "HR Manaer" },
  { id: "3", name: "Other" },
];

export function TellAboutPage() {
  const state = getLocalData("about") ?? {
    business_type: "",
    best_role: "",
    are_you_best: true,
  };

  const content = b("div");

  const serviceSelect = Select({
    value: state.business_type,
    className: "register-country-selector w-full",
    label: "Work",
    options: [
      { id: "1", name: "Work" },
      { id: "2", name: "Study" },
      { id: "3", name: "Business" },
    ],
    setValue: (v) => {
      state.business_type = v;
      render();
    },
  });

  const serviceSelectGroup = b(
    "div",
    { className: "register-phone-group" },
    b("label", {}, "Why will you use the service?"),
    b("div", { className: "inputs" }, serviceSelect)
  );

  const roleSelect = Select({
    value: state.best_role,
    className: "register-country-selector w-full",
    label: "Business Owner",
    options: roleOptions,
    setValue: (v) => {
      state.best_role = v;
      render();
    },
  });

  const roleSelectGroup = b(
    "div",
    { className: "register-phone-group" },
    b("label", {}, "What describes you best?"),
    b("div", { className: "inputs" }, roleSelect)
  );

  const radioGroup = b(
    "div",
    { className: "register-radio-group" },
    b("label", {}, "What describes you best?"),
    RadioGroup({
      // className: "register-country-selector w-full",
      options: [
        { value: "1", label: "Yes" },
        { value: "2", label: "No" },
      ],
      name: "test",
      value: state?.are_you_best ? "1" : "2",
      setValue: (v) => {
        state.are_you_best = v == "1";
        render();
      },
    })
  );

  const form = b(
    "form",
    {
      className: "px-3 register-form",
      onSubmit: (e) => {
        e.preventDefault();
        console.log("submitted state: ", state);
      },
    },
    serviceSelectGroup,
    roleSelectGroup,
    radioGroup
  );

  function render() {
    content.innerHTML = "";
    content.append(form);
  }

  render();
  return RegisterLayout({
    content,
    state: {
      key: "about",
      values: state,
    },
  });
}
