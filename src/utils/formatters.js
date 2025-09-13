export function formatPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 10); // faqat 10 ta raqamgacha olamiz

  const parts = [];
  if (digits.length > 0) parts.push(digits.substring(0, 3)); // 998
  if (digits.length > 3) parts.push(digits.substring(3, 6)); // 901
  if (digits.length > 6) parts.push(digits.substring(6, 8)); // 12
  if (digits.length > 8) parts.push(digits.substring(8, 10)); // 34

  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} ${parts[1]}`;
  if (parts.length === 3) return `${parts[0]} ${parts[1]}-${parts[2]}`;
  if (parts.length === 4)
    return `${parts[0]} ${parts[1]}-${parts[2]}-${parts[3]}`;

  return "";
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
