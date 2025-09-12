export function login(data) {
  for (const [k, v] of Object.entries(data)) {
    if (!v && k !== "rememberMe") {
      return Promise.reject({ [k]: `${k} is required` });
    }
  }

  localStorage.setItem("woorkroom.auth", JSON.stringify(data));
  return Promise.resolve();
}
