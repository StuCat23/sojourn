import GrainOverlay from "@/components/GrainOverlay";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import Features from "@/components/Features";
import JournalPreview from "@/components/JournalPreview";
import Manifesto from "@/components/Manifesto";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <GrainOverlay />
      <ScrollProgress />
      <main>
        <Hero />
        <Concept />
        <Features />
        <JournalPreview />
        <Manifesto />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
