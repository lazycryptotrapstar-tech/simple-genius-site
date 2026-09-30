import LogoDefs from './components/LogoDefs';
import Watermark from './components/Watermark';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Genius from './components/Genius/Genius';
import Proof from './components/sections/Proof';
import Packages from './components/sections/Packages';
import HowItWorks from './components/sections/HowItWorks';
import WhyUs from './components/sections/WhyUs';
import Founder from './components/sections/Founder';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import ScrollReveal from './components/polish/ScrollReveal';

// Page order follows the buyer's questions: what is it (hero), does it work
// (proof), what does it cost (packages), how does it go (process), why you
// (why us), who am I trusting (founder), what about... (FAQ), then talk.
// The industry marquee was cut: generic pills with no proof behind them.
export default function App() {
  return (
    <>
      <LogoDefs />
      <Watermark />
      <Nav />

      <main>
        <Hero>
          <Genius />
        </Hero>

        <ScrollReveal><Proof /></ScrollReveal>
        <ScrollReveal><Packages /></ScrollReveal>
        <ScrollReveal><HowItWorks /></ScrollReveal>
        <ScrollReveal><WhyUs /></ScrollReveal>
        <ScrollReveal><Founder /></ScrollReveal>
        <ScrollReveal><FAQ /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
      </main>

      <Footer />
    </>
  );
}
