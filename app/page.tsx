import { Capabilities } from "@/components/sections/Capabilities";
import { CoreSkills } from "@/components/sections/CoreSkills";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PipelineExperience } from "@/components/three/PipelineExperience";
import { Process } from "@/components/sections/Process";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Stats } from "@/components/sections/Stats";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { WhyNilo } from "@/components/sections/WhyNilo";

export default function Home() {
  return (
    <>
      {/* Hero + narrative in one: the Fable-directed pipeline (poster hero →
          media expansion → six chapters → handoff). Its final beat is
          "That's the process. Here's the proof." so SelectedWork must come
          immediately after it. */}
      <PipelineExperience />
      <SelectedWork />
      {/* Cinematic dark beat: the scroll-driven "Our Core Skills" reveal picks
          up straight from the work grid (like the reference), then flows into
          the kinetic TechMarquee before returning to the light Capabilities. */}
      <CoreSkills />
      {/* Dark kinetic interludes (TechMarquee, Stats) break up the light
          sections so the page alternates light/dark instead of flat white. */}
      <TechMarquee />
      <Capabilities />
      <Stats />
      <Process />
      <WhyNilo />
      <FinalCTA />
    </>
  );
}
