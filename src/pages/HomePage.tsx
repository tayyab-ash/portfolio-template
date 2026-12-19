import { usePageMeta } from "../hooks/usePageMeta";
import { Hero } from "../components/home/Hero";
import { Approach, ContactCta, Education, SelectedWork, TechnicalRange } from "../components/home/HomeSections";

export default function HomePage() {
  usePageMeta({});

  return (
    <>
      <Hero />
      <SelectedWork />
      <Approach />
      <TechnicalRange />
      <Education />
      <ContactCta />
    </>
  );
}
