import Hero from "../components/Hero";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      {/* SECTION 1: Hero + Marquee (ID: expertise matches your navbar link) */}
      <section id="expertise">
        <Hero />
      </section>

      {/* SECTION 4: Contact */}
      <Contact />
    </>
  );
}