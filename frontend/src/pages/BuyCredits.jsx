import { assets, plans } from "../assets/assets";

export const BuyCredits = () => {
  return (
    <div className="text-center min-h-[80vh] mb-4 space-y-10">
      <button className="border rounded-full px-4 py-2 bg-white hover:scale-110 transition-all duration-300">
        our plans
      </button>
      <h1 className="text-2xl font-semibold">
        Choose the plan that's right for you
      </h1>
      <div className="flex flex-wrap justify-center sm:grid grid-cols-3 gap-4 text-start">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-white rounded-md px-5 py-10 hover:scale-105 transition-all duration-300"
          >
            <img
              src={assets.logo_icon}
              alt="logo-icon"
              width={33}
              className="mb-3"
            />
            <h2 className="font-bold">{plan.id}</h2>
            <p className="text-gray-400 text-sm">{plan.desc}</p>
            <p className="py-5 font-semibold text-3xl">
              ${plan.price}{" "}
              <span className="text-sm text-gray-400">/{plan.credits}</span>
            </p>
            <button className="px-4 py-2 bg-black rounded-md text-center text-white w-full cursor-pointer">
              Get Started
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
