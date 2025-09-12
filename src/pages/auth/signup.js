import { RegisterLayout } from "../../components/layout/register-layout.js";
import Alert from "../../components/ui/alert.js";
import { Input } from "../../components/ui/input.js";
import { OTPInput } from "../../components/ui/otp-input.js";
import Select from "../../components/ui/select.js";
import { b } from "../../utils/component-builder.js";
import { timeFormatter } from "../../utils/formatters.js";

const state = { phone: "", email: "", password: "", country: "1", otp: "" };

export function SignUpPage() {
  const content = b("div");

  function buildForm() {
    const countrySelect = Select({
      value: state.country,
      className: "register-country-selector",
      options: [
        { id: "1", name: "+1" },
        { id: "2", name: "+998" },
        { id: "3", name: "+2" },
      ],
      setValue: (v) => {
        state.country = v;
        render();
      },
    });

    const phoneInput = Input({
      type: "text",
      value: state.phone,
      name: "phone",
      className: "register-phone",
      wrapperClassName: "w-full",
      placeholder: "345 567-23-56",
      onInput: (v, e) => {
        state.phone = v;
        e.target.value = state.phone;
      },
    });

    const phoneGroup = b(
      "div",
      { className: "register-phone-group" },
      b("label", {}, "Mobile Number"),
      b("div", { className: "inputs" }, countrySelect, phoneInput)
    );

    const optInput = OTPInput({
      len: 4,
      label: "Code from SMS",
      onComplete: (v) => (state.otp = v),
    });

    const emailInput = Input({
      type: "email",
      value: state.email,
      label: "Email",
      placeholder: "youremail@gmail.com",
      name: "email",
      onInput: (v, e) => {
        state.email = v.trim().toLowerCase();
        e.target.value = state.email;
      },
    });

    const passwordInput = Input({
      type: "password",
      value: state.password,
      label: "Password",
      placeholder: "••••••••",
      name: "password",
      onInput: (v, e) => {
        state.password = v;
        e.target.value = state.password;
      },
    });
    const alert = b("div");
    let seconds = 5;

    const smsAlert = Alert({
      text: `SMS was sent to your number +1 345 673-56-67 It will be valid for ${timeFormatter(
        seconds
      )}`,
    });
    alert.append(smsAlert);

    // const timer = setInterval(() => {
    //   seconds -= 1;

    //   if (seconds < 0) {
    //     clearInterval(timer);
    //     smsAlert.querySelector(".alert-text").textContent = "SMS code expired";
    //   } else {
    //     smsAlert.querySelector(
    //       ".alert-text"
    //     ).textContent = `SMS was sent to your number +1 345 673-56-67 It will be valid for ${timeFormatter(
    //       seconds
    //     )}`;
    //   }
    // }, 1000);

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
      optInput,
      alert,
      emailInput,
      passwordInput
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
