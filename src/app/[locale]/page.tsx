import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Showcase } from "@/components/home/showcase";
import { Process } from "@/components/home/process";
import { CTA } from "@/components/home/cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Showcase />
      <Process />
      <CTA />
    </main>
  );
}
