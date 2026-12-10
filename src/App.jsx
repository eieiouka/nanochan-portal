import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import MathResearch from "./components/MathResearch/MathResearch";
import SNS from "./components/SNS/SNS";
import SubSNS from "./components/SubSNS/SubSNS";
import Booth from "./components/Booth/Booth";
import Links from "./components/Links/Links";
import Game from "./components/Game/Game";
import Puzzle from "./components/Puzzle/Puzzle";
import RTA from "./components/RTA/RTA";
import Achieve from "./components/Achieve/Achieve";
import Gallery from "./components/Gallery/Gallery";
import PlayingCards from "./components/PlayingCards/PlayingCards";

import "./App.css";

export default function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <MathResearch />
        <SNS />
        <SubSNS />
        <Booth />
        <Links />
        <Game />
        <Puzzle />
        <PlayingCards />
        <RTA />
        <Achieve />
        <Gallery />
      </main>
    </>
  );
}
