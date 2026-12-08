import Intro from "../components/Landing/Intro";
import Sections from "../components/Landing/Sections";
import Testimonial from "../components/Landing/Testimonial";
import Works from "../components/Landing/Works";
import Footer from "../components/Landing/Footer";
import Smarthand from "../components/Landing/Smarthand";

export default function LandingPage() {
  return (
    <>
      <Intro></Intro>
      <Sections></Sections>
      <Smarthand></Smarthand>
      <Works></Works>
      <Testimonial></Testimonial>
      <Footer></Footer>
   </>
  );
}
