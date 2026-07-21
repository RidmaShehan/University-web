export const revalidate = 60;

import {
  HomeHero,
  GlobalRecognition,
  ManagingDirector,
  CoreValues,
  UniversityLeadership,
  WorldClassFacilities,
  StartJourneyCTA
} from "@/components/home-sections";
import { PublicShell } from "@/components/site-shell";

export default function Home() {
  return (
    <PublicShell>
      <HomeHero />
      <GlobalRecognition />
      <ManagingDirector />
      <CoreValues />
      <UniversityLeadership />
      <WorldClassFacilities />
      <StartJourneyCTA />
    </PublicShell>
  );
}

