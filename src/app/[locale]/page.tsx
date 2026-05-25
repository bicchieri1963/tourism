import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { MenuSection } from "@/components/MenuSection";
import { Booking } from "@/components/Booking";
import { Pricing } from "@/components/Pricing";
import { Contact } from "@/components/Contact";
import { Legal } from "@/components/Legal";
import { Footer } from "@/components/Footer";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <MenuSection />
        <Pricing />
        <Booking />
        <Contact />
        <Legal />
      </main>
      <Footer />
    </>
  );
}
