import { assets } from "../assets/assets";

export const Footer = () => {
  return (
    <div className="flex items-center justify-between pb-3">
      {/* left part*/}
      <img src={assets.logo} alt="footer-logo" className="w-32 pr-4" />
      <p className="text-gray-600 flex-1 text-sm border-l border-gray-400 pl-2 max-sm:hidden">
        All rights reserved. Copyright &copy;bg remover
      </p>

      {/* right part*/}
      <div className="flex gap-4">
        <img src={assets.facebook_icon} width={40} />
        <img src={assets.twitter_icon} width={40} />
        <img src={assets.google_plus_icon} width={40} />
      </div>
    </div>
  );
};
