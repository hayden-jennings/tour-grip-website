import { Header } from "@/components/header";
import { ScrollStory } from "@/components/scroll-story";
import { WaitlistSection } from "@/components/waitlist-section";

export default function Home() {
  return (
    <main className="landing-page">
      <Header />
      <ScrollStory />
      <WaitlistSection />
    </main>
  );
}
