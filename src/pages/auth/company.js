export function TellCompany() {
  const div = document.createElement("div");
  div.innerHTML = `
    <h1>TellCompany</h1>
    <a href="#/auth/welcome">Back to Auth</a>
  `;
  return div;
}
