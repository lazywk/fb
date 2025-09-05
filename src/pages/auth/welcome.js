export function WelcomePage() {
  const div = document.createElement("div");
  div.innerHTML = `
    <h1>WelcomePage</h1>
    <a href="#/auth/sign-in">Sign In</a>
  `;
  return div;
}
