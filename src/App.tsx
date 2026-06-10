import SmoothScroll from "./components/SmoothScroll";
import Ambient from "./components/Ambient";
import StudentMediaMeta from "./components/StudentMediaMeta";
import Header from "./components/Header";
import LogoMorph from "./components/LogoMorph";
import AboutIntro from "./components/AboutIntro";
import Hero from "./components/Hero";
import StatsBand from "./components/StatsBand";
import HowItWorks from "./components/HowItWorks";
import Lessons from "./components/Lessons";
import Benefits from "./components/Benefits";
import Gallery from "./components/Gallery";
import StudentWorks from "./components/StudentWorks";
import Roadmap from "./components/Roadmap";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <SmoothScroll>
      <Ambient />
      <StudentMediaMeta />
      <Header />
      <LogoMorph />
      <main>
        <AboutIntro />
        <Hero />
        <HowItWorks />
        <StatsBand />
        <Lessons />
        <Benefits />
        <Gallery />
        <StudentWorks />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
