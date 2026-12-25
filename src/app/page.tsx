import dynamic from "next/dynamic";
import About from "@/components/About";
import { FactsTable, entityFactRows } from "@/components/AiVisibilityBlocks";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HomeFaqStructuredData from "@/components/HomeFaqStructuredData";
import Locations from "@/components/Locations";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import TopLocations from "@/components/TopLocations";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      <HomeFaqStructuredData />
      <Header />
      <main className="flex-1">
        <Hero />
        <FactsTable heading="Zubaida Digital at a Glance" rows={entityFactRows()} />
        <TopLocations />
        <Services />
        <Portfolio />
        <About />
        <Locations />
        <FaqSection slug="home" />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
