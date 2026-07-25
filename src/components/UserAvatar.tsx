import { cn } from "../lib/utils";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface UserAvatarProps {
  username?: string | null;
  className?: string;
  size?: "default" | "sm" | "lg";
}

const getInitial = (username?: string | null) => {
  const trimmedUsername = username?.trim();
  return trimmedUsername ? trimmedUsername[0].toUpperCase() : "?";
};

const UserAvatar = ({ username, className, size = "default" }: UserAvatarProps) => {
  return (
    <Avatar size={size} className={className} aria-label={username ?? "已删除用户"}>
      <AvatarFallback
        className={cn(
          "bg-[#eef2ff] font-semibold text-[#5e6ad2]",
          !username && "bg-gray-100 text-gray-500",
        )}
      >
        {getInitial(username)}
      </AvatarFallback>
    </Avatar>
  );
};

export default UserAvatar;
