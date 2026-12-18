import { useEffect, useState } from "react";
import { useReveal, useTheme, usePointer } from "./hooks";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Why from "./components/Why";
import Process from "./components/Process";
import Tech from "./components/Tech";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { LogoDefs } from "./components/Logo";

export default function App() {
  const { dark, toggle } = useTheme();
  const [go, setGo] = useState(false);
  const [gone, setGone] = useState(false);
  useReveal();
  usePointer();

  // intro: loader slides away, then the hero headline reveals (body.in)
  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const t = setTimeout(() => {
      setGo(true);
      document.body.classList.add("in");
      setTimeout(() => setGone(true), 1000);
    }, rm ? 0 : 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <LogoDefs />
      {!gone && <Loader go={go} />}
      <div id="cur" aria-hidden="true" /><div id="dot" aria-hidden="true" />
      <Header dark={dark} onToggleTheme={toggle} />
      <main>
        <Hero /><About /><Services /><Why /><Process /><Tech /><Contact />
      </main>
      <Footer />
    </>
  );
}
