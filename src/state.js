const STATE_KEY = "woorkroom";

const defaultState = {
  rememberMe: false,
  signin: { email: "", password: "" },
  onboarding: {
    step: 1,
    phone: { cc: "+998", number: "", otp: "", otpExpiresAt: 0 },
    profile: { useCase: "", role: "", newsletterOptIn: true },
    company: { name: "", direction: "", teamSize: "" },
    invites: ["member@gmail.com"],
  },
};

function loadState() {
  const saved = localStorage.getItem(STATE_KEY);
  return saved ? JSON.parse(saved) : defaultState;
}

function saveState(state) {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function updateState(path, value) {
  const state = loadState();
  const keys = path.split(".");
  let temp = state;
  keys.forEach((key, i) => {
    if (i === keys.length - 1) temp[key] = value;
    else temp = temp[key];
  });
  saveState(state);
  return state;
}

export { loadState, saveState, updateState };
