import { assets } from "../assets/assets";

export const Results = () => {
  return (
    <div className="min-h-[75vh] mb-4">
      {/* image container*/}
      <div className="bg-white drop-shadow-lg px-6 py-4 space-y-4">
        {/* top part*/}
        <div className="flex flex-col sm:grid grid-cols-2 gap-6">
          {/* left part*/}
          <div>
            <p className="font-semibold text-gray-600 mb-2">Original Image</p>
            <img
              src={assets.image_w_bg}
              alt="image-with-background"
              className="rounded-md border "
            />
          </div>

          {/* right part*/}
          <div>
            <p className="font-semibold text-gray-600 mb-2">
              After background Remover
            </p>
            <div className="rounded-md border-gray-300 border overflow-hidden relative bg-layer">
              <img src={assets.image_wo_bg} alt="image-without-background" />
              {/* <div className="absolute right-1/2 bottom-1/2 transform translate-x-1/2 translate-y-1/2">
                <div className="border-4 h-12 w-12 rounded-full animate-spin border-violet-600 border-t-transparent"></div>
              </div>*/}
            </div>
          </div>
        </div>

        {/* bottom part*/}
        <div className="flex sm:justify-end justify-center flex-wrap gap-5 mt-5 items-center">
          <button className="text-violet-500 border rounded-full text-center px-4 py-2 hover:scale-105 cursor-pointer transition-all duration-200">
            Try another image
          </button>
          <a className="bg-gradient-to-r from-violet-600 to-pink-600 text-white text-center px-4 py-2 rounded-full hover:scale-105 cursor-pointer transition-all duration-200">
            Download image
          </a>
        </div>
      </div>
    </div>
  );
};
