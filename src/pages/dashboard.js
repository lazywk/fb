import { PageHeader } from "../components/shared/page-header";
import Button from "../components/ui/button";
import { b } from "../utils/component-builder";

export function DashboardPage() {
  return b(
    "div",
    {},
    PageHeader({
      pageTitle: "Nearest Events",
      backText: "Back to Dashboard",
      center: [Button({ text: "center 1" })],
      right: [Button({ text: "right 1" })],
    })
  );
}
