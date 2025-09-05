export function InviteMembers() {
  const div = document.createElement("div");
  div.innerHTML = `
    <h1>InviteMembers</h1>
    <a href="#/auth/welcome">Back to Auth</a>
  `;
  return div;
}
