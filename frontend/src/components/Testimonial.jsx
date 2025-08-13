import { testimonialsData } from "../assets/assets";

export const Testimonial = () => {
  return (
    <div className="space-y-10 py-10">
      <h2 className="text-center font-semibold bg-gradient-to-r from-gray-900 to-gray-500 text-transparent bg-clip-text text-2xl md:text-3xl lg:text-4xl">
        Customer Testimonial
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 mx-auto max-w-4xl gap-8">
        {testimonialsData.map((data) => (
          <div
            key={data.id}
            className="p-4 bg-white drop-shadow-lg hover:scale-105 rounded-lg space-y-2 transition-all duration-200"
          >
            <h3 className="font-extrabold text-xl">"</h3>
            <p className="text-gray-500 text-sm">{data.text}</p>
            <div className="flex gap-4">
              <img
                src={data.image}
                alt="logo"
                className="rounded-full h-14 w-14"
              />
              <div>
                <h4 className="font-semibold text-sm">{data.author}</h4>
                <p className="text-gray-600 text-sm">{data.jobTitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
