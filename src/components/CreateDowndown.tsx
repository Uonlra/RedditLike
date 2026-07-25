import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import CreateCommunityModal from "./CreateCommunityModal";

interface CreateDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const optionClassName =
  "flex w-full min-h-12 cursor-pointer items-center gap-3 rounded-sm border-0 bg-transparent px-2.5 py-2 text-left text-inherit no-underline hover:bg-surface-2";

const CreateDropdown = ({ isOpen, onClose }: CreateDropdownProps) => {
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);
  const location = useLocation();
  const subredditMatch = location.pathname.match(/^\/r\/([^/]+)(?:\/|$)/);
  const currentSubreddit = subredditMatch
    ? decodeURIComponent(subredditMatch[1])
    : null;

  if (!isOpen) return null;

  const handleCreateCommunity = () => {
    setIsCommunityModalOpen(true);
  };

  return (
    <>
      <div className="fixed inset-0 z-[101]" onClick={onClose} />

      <div className="absolute top-[calc(100%+4px)] right-0 z-[102] w-[280px] rounded-sm border border-border bg-surface-1 shadow-sm">
        <div className="border-b border-border px-3.5 pt-3 pb-2 text-[10px] font-semibold tracking-wide text-text-faint uppercase">
          创建
        </div>
        <div className="px-1.5 pt-1.5 pb-2">
          {currentSubreddit && (
            <Link
              className={optionClassName}
              to={`/r/${encodeURIComponent(currentSubreddit)}/submit`}
              onClick={onClose}
            >
              <div className="flex size-6 shrink-0 items-center justify-center text-text-subtle [&_svg]:size-3.5">
                <FaPlus />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="text-sm leading-[18px] font-semibold text-text">
                  发帖
                </span>
                <span className="text-xs leading-4 text-text-faint">
                  发布到 r/{currentSubreddit}
                </span>
              </div>
            </Link>
          )}

          <button
            type="button"
            className={optionClassName}
            onClick={handleCreateCommunity}
          >
            <div className="flex size-6 shrink-0 items-center justify-center text-text-subtle [&_svg]:size-3.5">
              <FaPlus />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="text-sm leading-[18px] font-semibold text-text">
                社区
              </span>
              <span className="text-xs leading-4 text-text-faint">
                创建新社区
              </span>
            </div>
          </button>
        </div>
      </div>

      <CreateCommunityModal
        isOpen={isCommunityModalOpen}
        onClose={() => {
          setIsCommunityModalOpen(false);
          onClose();
        }}
      />
    </>
  );
};

export default CreateDropdown;
