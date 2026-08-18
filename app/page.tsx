import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Skills } from "@/sections/skills";
import { Experience } from "@/sections/experience";
import { Projects } from "@/sections/projects";
import { GitHub } from "@/sections/github";
import { Achievements } from "@/sections/achievements";
import { Contact } from "@/sections/contact";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <GitHub />
      <Achievements />
      <Contact />
    </main>
  );
}
