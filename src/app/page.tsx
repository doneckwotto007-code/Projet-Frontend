import { WhyTaskD as Avantages } from "@/components/home/Avantages";
import BandeauProductivite from "@/components/home/BandeauProductivite";
import Footer from "@/components/home/Footer";
import Hero from "@/components/home/Hero";
import Navbar from "@/components/home/Navbar";
import Partenaires from "@/components/home/Partenaires";
import {TopProfessionals as Professionnels} from "@/components/home/Professionnels";
import {Testimonials as Temoignages} from "@/components/home/Temoignages";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partenaires />
        <Avantages />
        <BandeauProductivite />
        <Professionnels />
        <Temoignages />
      </main>
      <Footer />
    </>
  );
}