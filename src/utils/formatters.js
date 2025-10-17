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

export function formatDate(dateStr) {
  const [day, month, year] = dateStr.split("-");
  const date = new Date(`${year}-${month}-${day}`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(dateStr) {
  const [datePart, timePart] = dateStr.split(" ");
  const [day, month, year] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);

  const date = new Date(year, month - 1, day, hour, minute);
  const now = new Date();

  const isToday = date.toDateString() === now.toDateString();

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const isTomorrow = date.toDateString() === tomorrow.toDateString();

  const timeString = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  if (isToday) return `Today | ${timeString}`;
  if (isTomorrow) return `Tomorrow | ${timeString}`;

  const dateString = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return `${dateString} | ${timeString}`;
}
