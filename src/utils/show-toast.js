export function showToast(message, duration = 3000, className) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${className}`;
  toast.textContent = message;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

export const toast = {
  success: (message, duration = 3000) =>
    showToast(message, duration, "toast-success"),
  error: (message, duration = 3000) =>
    showToast(message, duration, "toast-error"),
};
