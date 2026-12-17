import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { About } from "@/components/sections/About";
import { Packages } from "@/components/sections/Packages";
import { Contact } from "@/components/sections/Contact";

/**
 * Midnight introduces Eddie and the first project; Ivory holds the work, the
 * person and the services; Midnight closes with contact.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Packages />
      <Contact />
    </>
  );
}
