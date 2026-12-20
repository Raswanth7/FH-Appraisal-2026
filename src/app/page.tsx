import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Conclusion } from "@/components/sections/conclusion/conclusion";
import { Hero } from "@/components/sections/hero/hero";
import { Showcase } from "@/components/sections/showcase/showcase";
import { Stats } from "@/components/sections/stats/stats";
import { exploredCopy, pocs, projects, shippedCopy } from "@/content";

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <Hero />
        <Stats />
        <Showcase copy={shippedCopy} items={projects} />
        <Showcase copy={exploredCopy} items={pocs} variant="explored" />
        <Conclusion />
      </main>
      <ScrollProgress />
    </SmoothScroll>
  );
}
