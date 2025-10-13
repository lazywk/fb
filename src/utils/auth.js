export function login(data) {
  localStorage.clear();
  for (const [k, v] of Object.entries(data)) {
    if (!v && k !== "rememberMe") {
      return Promise.reject({ [k]: `${k} is required` });
    }
  }

  localStorage.setItem("woorkroom.auth", JSON.stringify(data));
  return Promise.resolve();
}

export function loginSuccess() {
  localStorage.setItem("isAuthenticated", true);
  window.location.replace("/");
}

export function logout() {
  localStorage.clear();
  window.location.replace("/#/auth/sign-in");
}

export function checkAuthentication() {
  const isAuthenticated = localStorage.getItem("isAuthenticated") ?? false;
  if (!isAuthenticated) {
    logout();
  }
}

export const isAuthenticated = () =>
  localStorage.getItem("isAuthenticated") ?? false;

export const onboardingPaths = ["sign-up", "about", "company", "invite"];

export function getLocalData(storageKey) {
  const d = localStorage.getItem(storageKey);
  return d ? JSON.parse(d) : null;
}

export function updateRegisterState(state) {
  if (state?.key) {
    const data = getLocalData(state.key) ?? (state.key == "invite" ? [] : {});
    const sdata =
      state.key == "invite"
        ? state.values
        : {
            ...data,
            ...state.values,
          };
    localStorage.setItem(state.key, JSON.stringify(sdata));
  }
}
