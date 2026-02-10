import Header from "@/components/dom/Header";
import Hero from "@/components/dom/Hero";
import AboutCompany from "@/components/dom/AboutCompany";
import Services from "@/components/dom/Services";
import BusinessConsulting from "@/components/dom/BusinessConsulting";
import NewsYoutube from "@/components/dom/NewsYoutube";
import IntellectualClub from "@/components/dom/IntellectualClub";
import Contacts from "@/components/dom/Contacts";
import Footer from "@/components/dom/Footer";
import SequenceScroll from "@/components/canvas/SequenceScroll";

export default function Home() {
  return (
    <main className="relative w-full">
      <Header />

      {/* Fixed Scrollytelling Background */}
      <SequenceScroll
        heroPath="/sequences/hero"
        heroFrames={192}
        scrollPath="/sequences/second"
        scrollFrames={192}
        className="pointer-events-none"
      />

      {/* Scrollable Content */}
      <div className="relative z-10 w-full">
        <Hero />
        <AboutCompany />
        <Services />
        <BusinessConsulting />
        <NewsYoutube />
        <IntellectualClub />
        <Contacts />
        <Footer />
      </div>
    </main>
  );
}
