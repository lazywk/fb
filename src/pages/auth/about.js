export function TellAbout() {
  const div = document.createElement("div");
  div.innerHTML = `
    <h1>TellAbout</h1>
    <a href="#/auth/welcome">Back to Auth</a>
  `;
  return div;
}
