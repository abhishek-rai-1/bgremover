import { assets } from "../assets/assets";

export const Magic = () => {
  return (
    <div className="space-y-6 py-10 text-center">
      <h2 className="bg-gradient-to-r from-gray-900 to-gray-600 text-center bg-clip-text text-transparent text-2xl md:text-3xl lg:text-4xl">
        See the magic. Try now
      </h2>
      <div className="max-sm:w-full">
        <input type="file" id="imageFile2" accept=".jpeg,.png" hidden />
        <label
          htmlFor="imageFile2"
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
  );
};
