import { cn } from "../lib/utils";

interface UserAvatarProps {
  username?: string | null;
  className?: string;
  size?: "default" | "sm" | "lg";
}

const getInitial = (username?: string | null) => {
  const trimmedUsername = username?.trim();
  return trimmedUsername ? trimmedUsername[0].toUpperCase() : "?";
};

const sizeClass = {
  sm: "text-xs",
  default: "text-sm",
  lg: "text-base",
} as const;

const UserAvatar = ({
  username,
  className,
  size = "default",
}: UserAvatarProps) => {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-semibold leading-none",
        username ? "text-primary" : "text-text-faint",
        sizeClass[size],
        className,
      )}
      aria-label={username ?? "已删除用户"}
      aria-hidden={false}
    >
      {getInitial(username)}
    </span>
  );
};

export default UserAvatar;
