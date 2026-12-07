import ModelStage from "@/components/kit/ModelStage";
import ServerAssemblyModel from "@/components/models/ServerAssemblyModel";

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
      {/* 3D SCENIC MODEL STAGE (PERSISTENT PAGE-WIDE CANVAS) */}
      <ModelStage model={<ServerAssemblyModel />} scale={1.2} />

      {/* HERO SECTION - STORYBOARD STAGE 1: FLOATING SERVER ASSEMBLY REVEALED WITH K LOGO */}
      <div
        id="home"
        data-webild-section="HeroBoardFrame"
        data-webild-section-id="HeroBoardFrame-1"
        data-section="home"
        data-model='[{"at":0,"x":0,"y":0.02,"z":0.8,"rx":0.0,"ry":0.0,"scale":1.15,"explode":0.0,"spread":0.0,"sm":{"x":0,"scale":0.85}},{"at":1,"x":0,"y":-0.05,"z":0,"rx":0.1,"ry":-0.35,"scale":0.95,"explode":0.15,"spread":0.25,"sm":{"x":0,"scale":0.75}}]'
      >
        <HeroBoardFrame
          title="Infrastructure. Engineered to Perform."
          description="Networking, servers, virtualization, backup, and security—planned, configured, and supported with clarity by Keyhan IT."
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

      {/* 1. SERVICES SECTION - STORYBOARD STAGE 2: EXPLODED VIEW FOR NETWORKING & COMPUTE */}
      <div
        id="services"
        data-webild-section="ServicesSection"
        data-webild-section-id="ServicesSection-1"
        data-section="services"
        data-model='[{"at":0,"x":0.35,"y":0.02,"z":0,"rx":0.18,"ry":0.45,"scale":1.0,"explode":0.45,"spread":0.55,"sm":{"x":0,"scale":0.75}},{"at":1,"x":0.38,"y":-0.04,"z":0,"rx":0.22,"ry":0.95,"scale":1.05,"explode":0.85,"spread":0.75,"sm":{"x":0,"scale":0.75}}]'
      >
        <ServicesSection />
      </div>

      {/* 2. PROBLEMS WE SOLVE - STORYBOARD STAGE 3: EXPLODED VIEW FOR SECURITY & VIRTUALIZATION */}
      <div
        id="problems"
        data-webild-section="ProblemsSection"
        data-webild-section-id="ProblemsSection-1"
        data-section="problems"
        data-model='[{"at":0,"x":-0.35,"y":0.02,"z":0,"rx":-0.1,"ry":-0.6,"scale":1.05,"explode":0.9,"spread":0.8,"sm":{"x":0,"scale":0.75}},{"at":1,"x":-0.4,"y":-0.05,"z":0,"rx":-0.2,"ry":-1.25,"scale":1.1,"explode":1.25,"spread":0.88,"sm":{"x":0,"scale":0.75}}]'
      >
        <ProblemsSection />
      </div>

      {/* 3. PROCESS / HOW WE WORK */}
      <div
        id="process"
        data-webild-section="ProcessSection"
        data-webild-section-id="ProcessSection-1"
        data-section="process"
        data-model='[{"at":0,"x":0.38,"y":0.02,"z":0,"rx":0.12,"ry":1.15,"scale":1.0,"explode":0.65,"spread":0.65,"sm":{"x":0,"scale":0.75}},{"at":1,"x":0.35,"y":-0.04,"z":0,"rx":0.15,"ry":0.65,"scale":0.95,"explode":0.4,"spread":0.45,"sm":{"x":0,"scale":0.75}}]'
      >
        <ProcessSection />
      </div>

      {/* 4. ENGAGEMENT MODELS */}
      <div
        id="engagement"
        data-webild-section="EngagementSection"
        data-webild-section-id="EngagementSection-1"
        data-section="engagement"
        data-model='[{"at":0,"x":-0.35,"y":0.02,"z":0,"rx":-0.1,"ry":-0.85,"scale":0.95,"explode":0.35,"spread":0.45,"sm":{"x":0,"scale":0.75}},{"at":1,"x":-0.38,"y":-0.04,"z":0,"rx":-0.12,"ry":-0.45,"scale":0.9,"explode":0.25,"spread":0.35,"sm":{"x":0,"scale":0.75}}]'
      >
        <EngagementSection />
      </div>

      {/* 5. ABOUT KEYHAN IT */}
      <div
        id="about"
        data-webild-section="AboutKeyhanSection"
        data-webild-section-id="AboutKeyhanSection-1"
        data-section="about"
        data-model='[{"at":0,"x":0.35,"y":0.02,"z":0,"rx":0.08,"ry":0.45,"scale":0.9,"explode":0.2,"spread":0.3,"sm":{"x":0,"scale":0.7}},{"at":1,"x":0.38,"y":-0.04,"z":0,"rx":0.12,"ry":0.25,"scale":0.85,"explode":0.15,"spread":0.2,"sm":{"x":0,"scale":0.7}}]'
      >
        <AboutKeyhanSection />
      </div>

      {/* 6. FAQ */}
      <div
        id="faq"
        data-webild-section="FaqKeyhanSection"
        data-webild-section-id="FaqKeyhanSection-1"
        data-section="faq"
        data-model='[{"at":0,"x":-0.35,"y":0.02,"z":0,"rx":-0.12,"ry":-0.3,"scale":0.85,"explode":0.15,"spread":0.2,"sm":{"x":0,"scale":0.7}},{"at":1,"x":-0.38,"y":-0.04,"z":0,"rx":-0.15,"ry":-0.1,"scale":0.8,"explode":0.05,"spread":0.1,"sm":{"x":0,"scale":0.7}}]'
      >
        <FaqKeyhanSection />
      </div>

      {/* 7. CONTACT - STORYBOARD STAGE 5: LET'S BUILD YOUR NEXT INFRASTRUCTURE CONTACT SCENE */}
      <div
        id="contact"
        data-webild-section="ContactKeyhanSection"
        data-webild-section-id="ContactKeyhanSection-1"
        data-section="contact"
        data-model='[{"at":0,"x":0,"y":0.05,"z":0,"rx":0.05,"ry":-0.15,"scale":0.95,"explode":0.1,"spread":0.1,"sm":{"x":0,"scale":0.7}},{"at":1,"x":0,"y":-0.02,"z":0,"rx":0.0,"ry":0.0,"scale":1.05,"explode":0.0,"spread":0.0,"sm":{"x":0,"scale":0.75}}]'
      >
        <ContactKeyhanSection />
      </div>
    </>
  );
}
