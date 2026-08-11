import { SignInButton, UserButton, useUser } from "@clerk/react";
import { Authenticated, Unauthenticated } from "convex/react";
import { BarChart3 } from "lucide-react";
import { FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import CreateDropdown from "./CreateDropdown";
import SearchBar from "./SearchBar";
import { Button } from "./ui/button";

const iconButtonClassName =
  "size-8 rounded-sm text-gray-900 hover:bg-black/10 hover:text-gray-900 [&_svg]:size-5";

const Navbar = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 z-[100] h-[49px] w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-full w-full max-w-312 items-center justify-between gap-2 px-5">
        <Link
          to="/"
          className="flex items-center text-inherit no-underline hover:opacity-80"
          aria-label="返回首页"
        >
          <div className="flex min-w-fit cursor-pointer items-center gap-2 rounded-xs px-2 py-0.5 hover:bg-black/10">
            <span className="grid size-8 place-items-center rounded-sm bg-[#5e6ad2] text-lg font-bold leading-none text-white">
              u
            </span>
            <span className="hidden whitespace-nowrap text-[1.375rem] font-medium text-gray-900 md:inline">
              uedit
            </span>
          </div>
        </Link>

        <SearchBar />

{/*         <Link
          to="/charts"
          className="hidden shrink-0 text-sm font-medium text-gray-700 no-underline hover:text-gray-900 sm:inline"
        >
          图表
        </Link> */}

        <div className="flex min-w-fit items-center gap-1">
          <Unauthenticated>
            <SignInButton mode="modal">
              <Button
                type="button"
                size="sm"
                className="min-w-20 shrink-0 rounded-full bg-[#FF4500] px-4 font-bold text-white hover:bg-[#FF5722]"
              >
                登录
              </Button>
            </SignInButton>
          </Unauthenticated>

          <Authenticated>
            <CreateDropdown />

            <Button
              asChild
              type="button"
              variant="ghost"
              size="icon"
              className={iconButtonClassName}
              title="数据分析"
            >
              <Link to="/analytics" aria-label="数据分析">
                <BarChart3 />
              </Link>
            </Button>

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
