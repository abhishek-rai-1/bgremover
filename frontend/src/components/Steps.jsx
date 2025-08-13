import { assets } from "../assets/assets";

export const RemoveBackgroundSteps = () => {
  return (
    <div className="py-10 flex flex-col gap-10">
      <h1 className="max-sm:text-2xl sm:text-3xl md:text-5xl xl:text-6xl 2xl:text-7xl font-semibold bg-gradient-to-r from-gray-900 to-gray-400 text-transparent bg-clip-text text-center">
        Steps to remove Background <br /> image in seconds
      </h1>

      <div className="flex items-center flex-wrap gap-4 justify-center">
        <div className="rounded-lg p-4 flex flex-start gap-3 bg-white drop-shadow-lg hover:scale-105 transition-all duration-300">
          <img
            src={assets.upload_icon}
            alt="upload icon"
            className="max-w-10"
          />
          <div>
            <p className="text-xl font-bold">upload image</p>
            <p>this is a demo text will replace it later.</p>
          </div>
        </div>

        <div className="rounded-lg p-4 flex flex-start gap-3 bg-white drop-shadow-lg hover:scale-105 transition-all duration-300">
          <img
            src={assets.remove_bg_icon}
            alt="upload icon"
            className="max-w-10"
          />
          <div>
            <p className="text-xl font-bold">Remove Background</p>
            <p>this is a demo text will replace it later.</p>
          </div>
        </div>

        <div className="rounded-lg p-4 flex flex-start gap-3 bg-white drop-shadow-lg hover:scale-105 transition-all duration-300">
          <img
            src={assets.download_icon}
            alt="upload icon"
            className="max-w-10"
          />
          <div>
            <p className="text-xl font-bold">Downlaod image</p>
            <p>this is a demo text will replace it later.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
