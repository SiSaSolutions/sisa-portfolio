import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Capabilities } from "@/components/sections/Capabilities";
import { TechServices } from "@/components/sections/TechServices";
import { Engineering } from "@/components/sections/Engineering";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Capabilities />
      <TechServices />
      <Engineering />
      <About />
      <Process />
      <Contact />
    </>
  );
}
