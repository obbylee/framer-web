import CallToAction from "@/components/callToAction";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Pricing from "@/components/pricing";
import ProductShowcase from "@/components/productShowcase";
import Testimonials from "@/components/testimonials";
import Ticker from "@/components/ticker";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Ticker />
      <ProductShowcase />
      <Pricing />
      <Testimonials />
      <CallToAction />
      <Footer />
    </>
  );
}
