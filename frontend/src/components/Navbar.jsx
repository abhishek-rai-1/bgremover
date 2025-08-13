import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

export const Navbar = () => {
  const { openSignIn } = useClerk();
  const { isSignedIn, user } = useUser();

  return (
    <div className="flex max-sm:flex-col max-sm:gap-7 items-center justify-between py-6 w-full">
      <Link to="/">
        <img src={assets.logo} alt="nav-logo" className="w-32 sm:w-44" />
      </Link>

      {isSignedIn ? (
        <div>
          <UserButton />
        </div>
      ) : (
        <button
          onClick={() => openSignIn({})}
          className="flex items-center justify-center max-sm:w-full max-sm:mb-4 gap-4 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-500 text-white cursor-pointer"
        >
          Get Started
          <img
            src={assets.arrow_icon}
            alt="arrow-icon"
            className="w-3 sm:w-4"
          />
        </button>
      )}
    </div>
  );
};
