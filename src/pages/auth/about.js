import { RegisterLayout } from "../../components/layout/register-layout.js";
import RadioGroup from "../../components/ui/radio-group.js";
import Select from "../../components/ui/select.js";
import { b } from "../../utils/component-builder.js";

const state = {};

export function TellAbout() {
  const content = b("div");

  const countrySelect = Select({
    value: state.country,
    className: "register-country-selector w-full",
    label: "Work",
    options: [
      { id: "1", name: "Work" },
      { id: "2", name: "Study" },
      { id: "3", name: "Business" },
    ],
    setValue: (v) => {
      state.country = v;
      render();
    },
  });

  const phoneGroup = b(
    "div",
    { className: "register-phone-group" },
    b("label", {}, "Why will you use the service?"),
    b("div", { className: "inputs" }, countrySelect)
  );

  const countrySelect2 = Select({
    // value: state.country,
    className: "register-country-selector w-full",
    label: "Business Owner",
    options: [
      { id: "1", name: "Business Owner" },
      { id: "2", name: "HR Manaer" },
      { id: "3", name: "Other" },
    ],
    setValue: (v) => {
      state.country = v;
      render();
    },
  });

  const phoneGroup2 = b(
    "div",
    { className: "register-phone-group" },
    b("label", {}, "What describes you best?"),
    b("div", { className: "inputs" }, countrySelect2)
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
      defaultValue: "2",
      setValue: (v) => {
        state.country = v;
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
    phoneGroup,
    phoneGroup2,
    radioGroup
  );

  function render() {
    content.innerHTML = "";
    content.append(form);
  }

  render();
  return RegisterLayout({ content });
}
