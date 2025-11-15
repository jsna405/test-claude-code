import HeroSection from '@/components/HeroSection';
import PhilosophySection from '@/components/PhilosophySection';
import TheRealitySection from '@/components/TheRealitySection';
import HowWeWorkSection from '@/components/HowWeWorkSection';
import FinalCTASection from '@/components/FinalCTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-pure-black text-white">
      <HeroSection />
      <PhilosophySection />
      <TheRealitySection />
      <HowWeWorkSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
