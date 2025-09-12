import { RegisterLayout } from "../../components/layout/register-layout.js";
import { Input } from "../../components/ui/input.js";
import PillGroup from "../../components/ui/pill-group.js";
import Select from "../../components/ui/select.js";
import { b } from "../../utils/component-builder.js";

const state = {};

export function TellCompany() {
  const content = b("div");

  const emailInput = Input({
    value: state.name,
    label: "Your Company’s Name",
    placeholder: "Company’s Name",
    name: "name",
    onInput: (v, e) => {
      state.name = v.trim().toLowerCase();
      e.target.value = state.name;
    },
  });

  const countrySelect2 = Select({
    className: "register-country-selector w-full",
    label: "Business Direction",
    value: "1",
    options: [
      { id: "1", name: "IT and programming" },
      { id: "2", name: "Banking" },
      { id: "3", name: "Delivery serices" },
    ],
    setValue: (v) => {
      state.country = v;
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
    { className: "register-radio-group register-pill-group" },
    b("label", {}, "How many people in your team?"),
    PillGroup({
      // className: "register-country-selector w-full",
      name: "teamSize",
      options: [
        { value: "1", label: "Only me" },
        { value: "2", label: "2 - 5" },
        { value: "3", label: "6 - 10" },
        { value: "4", label: "11-20" },
        { value: "5", label: "21 - 40" },
        { value: "6", label: "41 - 50" },
        { value: "7", label: "51 - 100" },
        { value: "8", label: "101 - 500" },
      ],
      defaultValue: "1",
      setValue: (v) => {
        state.country = v;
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
    emailInput,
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
