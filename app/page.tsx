import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { Closing } from "@/components/sections/closing";
import { Credits } from "@/components/sections/credits";
import { Endings } from "@/components/sections/endings";
import { Foundation } from "@/components/sections/foundation";
import { Hero } from "@/components/sections/hero";
import { Locations } from "@/components/sections/locations";
import { Mechanics } from "@/components/sections/mechanics";
import { Monsters } from "@/components/sections/monsters";
import { SiteFooter } from "@/components/sections/site-footer";
import { Story } from "@/components/sections/story";

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <Story />
        <Locations />
        <Foundation />
        <Mechanics />
        <Monsters />
        <Endings />
        <Credits />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
