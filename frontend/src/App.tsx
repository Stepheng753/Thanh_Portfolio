import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { CertificationsAchievements } from './components/CertificationsAchievements';
import { LifeOutside } from './components/LifeOutside';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollReveal } from './components/ui/ScrollReveal';
import { ScrollToSeeMore } from './components/ui/ScrollToSeeMore';
import { PROFILE_DATA } from './data/portfolioData';

export function App() {
  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#111111] antialiased selection:bg-[#ef6f8e]/30 selection:text-[#111111]">
      {/* 1. Navbar */}
      <Navbar brandName={PROFILE_DATA.name} />

      {/* Main Content Sections */}
      <main>
        {/* 2. Hero */}
        <Hero profile={PROFILE_DATA} />

        {/* Scroll Hook */}
        <ScrollToSeeMore />

        {/* 3. About */}
        <ScrollReveal>
          <About storyText={PROFILE_DATA.aboutStory} />
        </ScrollReveal>

        {/* 4. Testimonials */}
        <ScrollReveal>
          <Testimonials />
        </ScrollReveal>

        {/* 5. Certifications & Achievements */}
        <ScrollReveal>
          <CertificationsAchievements />
        </ScrollReveal>

        {/* 6. Life Outside the Classroom */}
        <ScrollReveal>
          <LifeOutside />
        </ScrollReveal>

        {/* 7. Contact */}
        <ScrollReveal>
          <Contact emailAddress="thanhvg24@gmail.com" />
        </ScrollReveal>
      </main>

      {/* 8. Footer */}
      <Footer brandName={PROFILE_DATA.name} />
    </div>
  );
}

export default App;
