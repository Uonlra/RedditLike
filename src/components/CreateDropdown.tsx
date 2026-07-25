import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import CreateCommunityModal from "./CreateCommunityModal";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

/**
 * 覆盖 DropdownMenuItem 默认 focus:bg-accent / focus:**:text-accent-foreground。
 * 否则浅色 bg-gray-100 上会被强制成近白字，看起来像「字和背景同色」。
 */
const menuItemClassName =
  "min-h-14 cursor-pointer gap-3.5 rounded-sm px-3 py-2 text-gray-900 " +
  "focus:bg-gray-100 focus:text-gray-900 " +
  "data-[highlighted]:bg-gray-100 data-[highlighted]:text-gray-900 " +
  "focus:**:text-gray-900 data-[highlighted]:**:text-gray-900 " +
  "[&_svg]:text-gray-500 focus:[&_svg]:text-gray-500 data-[highlighted]:[&_svg]:text-gray-500 " +
  "[&_.menu-item-desc]:text-gray-500 focus:[&_.menu-item-desc]:text-gray-500 data-[highlighted]:[&_.menu-item-desc]:text-gray-500";

const CreateDropdown = () => {
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);
  const location = useLocation();
  const subredditMatch = location.pathname.match(/^\/r\/([^/]+)(?:\/|$)/);
  const currentSubreddit = subredditMatch
    ? decodeURIComponent(subredditMatch[1])
    : null;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 rounded-sm bg-white text-gray-900 hover:bg-gray-100 hover:text-gray-900 data-[state=open]:bg-gray-100 [&_svg]:size-5"
            aria-label="创建"
          >
            <FaPlus />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-[330px] border border-gray-200 bg-white p-0 text-gray-900 shadow-md ring-0"
        >
          <DropdownMenuLabel className="border-b border-gray-200 px-[18px] pt-3.5 pb-3 text-[10px] font-bold tracking-normal text-gray-500 uppercase">
            创建
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="hidden" />

          <div className="px-2 pt-2.5 pb-3">
            {currentSubreddit && (
              <DropdownMenuItem asChild className={menuItemClassName}>
                <Link
                  to={`/r/${encodeURIComponent(currentSubreddit)}/submit`}
                  className="flex items-center gap-3.5"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center [&_svg]:size-[15px]">
                    <FaPlus />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-sm leading-[18px] font-bold">
                      发帖
                    </span>
                    <span className="menu-item-desc text-xs leading-4">
                      发布到 r/{currentSubreddit}
                    </span>
                  </span>
                </Link>
              </DropdownMenuItem>
            )}

            <DropdownMenuItem
              className={menuItemClassName}
              onSelect={() => setIsCommunityModalOpen(true)}
            >
              <span className="flex size-6 shrink-0 items-center justify-center [&_svg]:size-[15px]">
                <FaPlus />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-sm leading-[18px] font-bold">社区</span>
                <span className="menu-item-desc text-xs leading-4">
                  创建新社区
                </span>
              </span>
            </DropdownMenuItem>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <CreateCommunityModal
        isOpen={isCommunityModalOpen}
        onClose={() => setIsCommunityModalOpen(false)}
      />
    </>
  );
};

export default CreateDropdown;
