import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import WhyChooseUs from "@/components/WhyChooseUs";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import Timeline from "@/components/Timeline";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <main data-testid="home-page" className="relative">
      <Header />
      <Hero />
      <About />
      <Timeline />
      <Services />
      <Fleet />
      <WhyChooseUs />
      <Industries />
      <Process />
      <QuoteForm />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
