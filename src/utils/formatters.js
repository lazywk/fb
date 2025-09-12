export function formatPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.replace(/^(\d{3})(\d{3})(\d{2})(\d{2})$/, "$1 $2-$3-$4");
}

export function timeFormatter(pieceOfSeconds) {
  const time = Number(pieceOfSeconds);

  const minutes = Math.floor(time / 60);
  const seconds = Math.ceil(time % 60);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}
