import Background from "../components/Background";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import Letter from "../components/Letter";
import Counter from "../components/Counter";
import LoveButton from "../components/Lovebutton";
import Musicplayer from "../components/Musicplayer";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Background /> 
      <Hero />
      <Gallery />
      <Letter />
      <Counter />
      <LoveButton />
      <Musicplayer />
      <Footer />
    </>
  );
}