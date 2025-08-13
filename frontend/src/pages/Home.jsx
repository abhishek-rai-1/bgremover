import { BgSlider } from "../components/BgSlider";
import { Hero } from "../components/Hero";
import { Magic } from "../components/Magic";
import { Navbar } from "../components/Navbar";
import { RemoveBackgroundSteps } from "../components/Steps";
import { Testimonial } from "../components/Testimonial";

export const Home = () => {
  return (
    <>
      <Hero />
      <RemoveBackgroundSteps />
      <BgSlider />
      <Testimonial />
      <Magic />
    </>
  );
};
