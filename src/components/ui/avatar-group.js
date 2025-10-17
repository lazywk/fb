/**
 *
 * @param {Partial<HTMLDivElement>} props
 * @param {Partial<HTMLImageElement>} [props.avatarProps]
 * @param {Array<{id: number, photo: string}>} [props.users]
 * @returns {HTMLImageElement}
 */

import { b } from "../../utils/component-builder";
import { Avatar } from "./avatar";

const AvatarGroup = (
  { users, avatarProps, className, ...props } = { users: [] }
) => {
  const container = document.createElement("div");
  container.className = "avatar-group " + (props?.className ?? "");

  container.append(
    ...users?.slice(0, 3).map((usr) => {
      return Avatar({ src: usr.photo, ...avatarProps });
    })
  );

  if (users?.length > 3) {
    container.appendChild(
      b("span", { className: "avatar avatar-more" }, `${users.length - 3}+`)
    );
  }

  return container;
};

export { AvatarGroup };
