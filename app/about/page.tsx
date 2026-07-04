import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/about/Hero";
import Story from "@/components/about/Story";
import WhyPearlsters from "@/components/about/WhyPearlsters";


export default function AboutPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Story />
      <WhyPearlsters />
    </>
  );
}