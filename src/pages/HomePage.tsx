import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import ServicesSection from "@/components/sections/services/ServicesSection";
import ProblemsSection from "@/components/sections/problems/ProblemsSection";
import ProcessSection from "@/components/sections/process/ProcessSection";
import EngagementSection from "@/components/sections/engagement/EngagementSection";
import AboutKeyhanSection from "@/components/sections/about/AboutKeyhanSection";
import FaqKeyhanSection from "@/components/sections/faq/FaqKeyhanSection";
import ContactKeyhanSection from "@/components/sections/contact/ContactKeyhanSection";

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          title="Reliable IT. Built Around Your Business."
          description="Networking, servers, virtualization, backup, and security—planned, configured, and supported with clarity."
          locationLine="Based in Ajman, UAE • Support by arrangement"
          primaryButton={{
            text: "Discuss Your IT Needs",
            href: "https://wa.me/971545406402",
          }}
          secondaryButton={{
            text: "Explore Services",
            href: "#services",
          }}
          introDelay={0.4}
        />
      </div>

      {/* 1. SERVICES */}
      <div id="services" data-webild-section="ServicesSection" data-webild-section-id="ServicesSection-1" data-section="services">
        <ServicesSection />
      </div>

      {/* 2. PROBLEMS WE SOLVE */}
      <div id="problems" data-webild-section="ProblemsSection" data-webild-section-id="ProblemsSection-1" data-section="problems">
        <ProblemsSection />
      </div>

      {/* 3. PROCESS / HOW WE WORK */}
      <div id="process" data-webild-section="ProcessSection" data-webild-section-id="ProcessSection-1" data-section="process">
        <ProcessSection />
      </div>

      {/* 4. ENGAGEMENT MODELS */}
      <div id="engagement" data-webild-section="EngagementSection" data-webild-section-id="EngagementSection-1" data-section="engagement">
        <EngagementSection />
      </div>

      {/* 5. ABOUT KEYHAN IT */}
      <div id="about" data-webild-section="AboutKeyhanSection" data-webild-section-id="AboutKeyhanSection-1" data-section="about">
        <AboutKeyhanSection />
      </div>

      {/* 6. FAQ */}
      <div id="faq" data-webild-section="FaqKeyhanSection" data-webild-section-id="FaqKeyhanSection-1" data-section="faq">
        <FaqKeyhanSection />
      </div>

      {/* 7. CONTACT */}
      <div id="contact" data-webild-section="ContactKeyhanSection" data-webild-section-id="ContactKeyhanSection-1" data-section="contact">
        <ContactKeyhanSection />
      </div>
    </>
  );
}
