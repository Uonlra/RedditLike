import { SignInButton, UserButton, useUser } from "@clerk/react";
import { Authenticated, Unauthenticated } from "convex/react";
import { useState } from "react";
import { FaPlus, FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import CreateDropdown from "./CreateDowndown";
import SearchBar from "./SearchBar";
import { Button } from "./ui/button";

const iconButtonClassName =
  "size-8 rounded-sm text-text-subtle hover:bg-surface-3 hover:text-text [&_svg]:size-4";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { user } = useUser();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 z-[100] h-[var(--nav-height)] w-full border-b border-border bg-surface-1">
      <div className="mx-auto flex h-full w-full max-w-[var(--page-max)] items-center justify-between gap-2 px-4">
        <Link
          to="/"
          className="flex shrink-0 items-center text-inherit no-underline"
          aria-label="返回首页"
        >
          <span className="rounded-sm px-1.5 py-0.5 text-[15px] font-semibold tracking-tight text-text hover:bg-surface-3">
            Forum
          </span>
        </Link>

        <SearchBar />

        <div className="flex min-w-fit items-center gap-1">
          <Unauthenticated>
            <SignInButton mode="modal">
              <Button
                type="button"
                size="sm"
                className="min-w-16 shrink-0 rounded-sm bg-primary px-3 font-semibold text-primary-foreground hover:bg-accent-hover"
              >
                登录
              </Button>
            </SignInButton>
          </Unauthenticated>

          <Authenticated>
            <div className="relative">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={iconButtonClassName}
                onClick={() => setShowDropdown((isOpen) => !isOpen)}
                aria-label="创建"
              >
                <FaPlus />
              </Button>
              <CreateDropdown
                isOpen={showDropdown}
                onClose={() => setShowDropdown(false)}
              />
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={iconButtonClassName}
              onClick={() => user?.username && navigate(`/u/${user.username}`)}
              title="查看个人主页"
              aria-label="查看个人主页"
            >
              <FaUser />
            </Button>

            <UserButton />
          </Authenticated>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
