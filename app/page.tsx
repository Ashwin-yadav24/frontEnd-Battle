import Navbar       from "@/components/Navbar";
import Hero         from "@/components/Hero";
import TrustedBy    from "@/components/TrustedBy";
import Features     from "@/components/Features";
import Pricing      from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ          from "@/components/FAQ";
import Footer       from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustedBy />
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
