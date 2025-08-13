import { assets } from "../assets/assets";

export const Hero = () => {
  return (
    <div className="flex justify-between items-center gap-4 max-sm:flex-col-reverse max-sm:items-start">
      {/* left part*/}
      <div className="max-w-[50%] space-y-5 max-sm:max-w-[100%]">
        <h1 className="max-sm:text-2xl sm:text-3xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold">
          Remove the <br />
          <span className="bg-gradient-to-r from-blue-400 to-violet-900 bg-clip-text text-transparent">
            Background
          </span>
          <br /> from images to free
        </h1>

        <p className="text-sm leading-6 text-gray-500">
          Looking for a fast and easy way to remove backgrounds from images? Our
          background remover tool helps you isolate subjects with incredible
          precision — no Photoshop needed. Whether you're editing product photos
          for your store, creating social media content, or just cleaning up a
          selfie, our tool delivers high-quality results in seconds. Just
          upload, preview, and download!
        </p>

        <div>
          <input type="file" id="imageFile" accept=".jpeg,.png" hidden />
          <label
            htmlFor="imageFile"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-700 to-violet-600 px-4 py-2 rounded-md cursor-pointer text-white"
          >
            <img
              src={assets.upload_btn_icon}
              alt="upload-button"
              className="w-4"
            />
            <p>upload your image (jpeg, png)</p>
          </label>
        </div>
      </div>

      {/* right part*/}
      <div className="flex-1">
        <img src={assets.header_img} alt="hero-image" />
      </div>
    </div>
  );
};
