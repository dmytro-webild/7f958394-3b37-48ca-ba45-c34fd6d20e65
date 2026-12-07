import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesStackingTilesMakro from "@/components/sections/features/FeaturesStackingTilesMakro";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import LiquidGlassCarouselSection from "@/components/sections/showcase/LiquidGlassCarouselSection";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import StrandField from "@/components/kit/StrandField";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />
      <StrandField />

      <LoaderChipFill
        label="Keyhan Network Security"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Business IT, Built to Work"
          title="Fewer IT Disruptions. More Focus on Your Business."
          description="Slow computers, unreliable connections, scattered files and unsuitable software take time away from your team. Keyhan IT helps businesses resolve these problems, choose suitable tools and create a more organised, dependable working environment."
          primaryButton={{
            text: "Discuss Your Project",
            href: "https://wa.me/971545406402"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/server-infrastructure-systems-delivering-ai-automation-cloud-storage_482257-124360.jpg"
          imageAlt="server room infrastructure"
          introDelay={1.2}
          kpis={[
            {
              label: "Network Infrastructure",
              value: "Configured & Tested"
            },
            {
              label: "Server Systems",
              value: "Managed & Maintained"
            },
            {
              label: "Security & Backup",
              value: "Monitored & Verified"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Work directly with Mohsen Keyhan on your IT infrastructure, with clear recommendations, an agreed scope and documented handover."
          items={[
            {
              icon: "wifi",
              title: "Networks & Wi-Fi",
              description: "Network design, switches, VLANs and Wi-Fi configuration using UniFi, MikroTik and HP equipment."
            },
            {
              icon: "server",
              title: "Servers & Virtualization",
              description: "Windows Server, Active Directory, Group Policy, DNS, DHCP and VMware administration."
            },
            {
              icon: "shield",
              title: "Backup & Security",
              description: "Veeam backup configuration, restore testing, firewall rules and remote access configuration."
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="FeaturesStackingTilesMakro" data-webild-section-id="FeaturesStackingTilesMakro-1" data-section="product" data-tone="card">
        <FeaturesStackingTilesMakro
          title="Practical IT Services for Your Workplace"
          description="Combining project-based technical delivery and ongoing IT support contracts (AMC) for reliable business operations."
          items={[
            {
              tag: "Employee Support & AMC",
              icon: "wrench",
              title: "Employee Support & System Maintenance",
              description: "Troubleshoot computers, email, printers and applications. Arrange routine checks, updates and device setup for new employees.",
              note: "Ongoing support contracts & maintenance",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-working-computer-with-green-monitor-office-worker_482257-32814.jpg?_wi=1",
              imageAlt: "Employee support and IT maintenance"
            },
            {
              tag: "Software Selection",
              icon: "layers",
              title: "Software Selection & Advice",
              description: "Assess the needs of finance, sales, administration and IT. Compare software by cost, features, usability and compatibility. Coordinate specialist implementation with the software provider where needed.",
              note: "Independent software evaluation & guidance",
              imageSrc: "https://img.b2bpic.net/free-photo/electrician-overalls-focused-work-switchboard-with-fuses-using-tablet_169016-66862.jpg?_wi=1",
              imageAlt: "Software selection and advice"
            },
            {
              tag: "Shared Files & Access",
              icon: "shield",
              title: "Shared Files & User Access",
              description: "Organise shared folders, cloud storage, user permissions and secure remote access so your team works efficiently.",
              note: "Organised permissions & cloud access",
              imageSrc: "https://img.b2bpic.net/free-photo/colleagues-work_23-2148499426.jpg",
              imageAlt: "Colleagues at work"
            },
            {
              tag: "Networking & Wi-Fi",
              icon: "wifi",
              title: "Wi-Fi That Supports Your Work",
              description: "Diagnose coverage gaps and connection issues. Configure your network around your office, devices and daily workload.",
              note: "UniFi, MikroTik & HP equipment",
              imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67805.jpg",
              imageAlt: "Network switchboard configuration"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Technical Scope"
          title="Technical Scope & Support Contracts"
          description="Confirmed IT infrastructure project delivery and ongoing annual maintenance support (AMC) for UAE businesses."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/close-up-shot-device-data-center_482257-110744.jpg"
          items={[
            {
              tag: "Managed Support",
              title: "Employee Support & Maintenance",
              description: "Troubleshoot computers, email, printers and applications. Arrange routine checks, updates and device setup for new employees.",
              shape: "screen",
              tags: [
                "Device Setup",
                "Helpdesk Support",
                "Routine Checks",
                "Printer & Email"
              ]
            },
            {
              tag: "Software Advisory",
              title: "Software Selection & Advice",
              description: "Assess the needs of finance, sales, administration and IT. Compare software by cost, features, usability and compatibility.",
              shape: "code",
              tags: [
                "Vendor Evaluation",
                "Tool Assessment",
                "Compatibility Check"
              ]
            },
            {
              tag: "Access Control",
              title: "Shared Files & User Access",
              description: "Organise shared folders, cloud storage, user permissions and secure remote access so your team works efficiently.",
              shape: "pen",
              tags: [
                "Shared Folders",
                "User Permissions",
                "Secure Remote Access"
              ]
            },
            {
              tag: "Server Admin",
              title: "Servers & Virtualization",
              description: "Configure Windows Server and VMware, manage virtual machines and plan migrations with agreed maintenance windows.",
              shape: "chart",
              tags: [
                "Windows Server",
                "VMware",
                "Maintenance Windows"
              ]
            },
            {
              tag: "Data Protection",
              title: "Veeam Backup & Recovery",
              description: "Automated Veeam backup configuration, job monitoring, and regular restore testing to safeguard business data.",
              shape: "bag",
              tags: [
                "Veeam Backup",
                "Job Monitoring",
                "Restore Testing"
              ]
            },
            {
              tag: "Network Security",
              title: "Firewall & VPN Security",
              description: "Review firewall rules, configure secure VPN access and separate network traffic with VLANs.",
              shape: "globe",
              tags: [
                "Firewall Rules",
                "VPN Access",
                "VLAN Segmentation"
              ]
            }
          ]}
        />
      </div>

      <div id="showcase" data-webild-section="LiquidGlassCarouselSection" data-webild-section-id="LiquidGlassCarouselSection-1" data-section="showcase" data-tone="card">
        <LiquidGlassCarouselSection
          tag="Infrastructure Focus"
          title="Infrastructure Focus"
          description="Illustrative infrastructure imagery. Each project is scoped individually."
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Workflow"
          title="A Clear Way to Work"
          description="How Mohsen Keyhan delivers structured IT infrastructure support and project delivery."
          items={[
            {
              company: "Phase 01",
              quote: "Start with your requirements and current issues.",
              name: "Understand",
              role: "Requirement Analysis",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-working-computer-with-green-monitor-office-worker_482257-32814.jpg?_wi=2",
              stats: [
                {
                  label: "Phase",
                  value: "Initial Review"
                },
                {
                  label: "Focus",
                  value: "Core Needs"
                }
              ]
            },
            {
              company: "Phase 02",
              quote: "Define the work, responsibilities and delivery expectations.",
              name: "Agree",
              role: "Scope Definition",
              imageSrc: "https://img.b2bpic.net/free-photo/electrician-overalls-focused-work-switchboard-with-fuses-using-tablet_169016-66862.jpg?_wi=3",
              stats: [
                {
                  label: "Phase",
                  value: "Agreed Scope"
                },
                {
                  label: "Focus",
                  value: "Clear Expectations"
                }
              ]
            },
            {
              company: "Phase 03",
              quote: "Configure, test and document the agreed solution.",
              name: "Deliver",
              role: "Implementation & Handover",
              imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-works-switchboard-overalls-against-backdrop-emergency-lighting_169016-66784.jpg?_wi=1",
              stats: [
                {
                  label: "Phase",
                  value: "Deployment"
                },
                {
                  label: "Handover",
                  value: "Documented Solution"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Questions"
          title="Frequently Asked Questions"
          highlight="Asked Questions"
          items={[
            {
              title: "Do you offer ongoing IT support contracts (AMC)?",
              description: "Yes, both project-based delivery and ongoing IT support contracts (AMC) are available depending on your business requirements."
            },
            {
              title: "Do you provide on-site support?",
              description: "Available by arrangement, based in Ajman, UAE."
            },
            {
              title: "Which networking brands do you support?",
              description: "UniFi, MikroTik and HP networking equipment."
            },
            {
              title: "How do you handle backups?",
              description: "Veeam setup, monitoring and restore testing."
            },
            {
              title: "Which server environments do you configure?",
              description: "Windows Server, Active Directory and VMware."
            },
            {
              title: "What security services do you offer?",
              description: "Firewall configuration, VPN access and segmentation."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Need technical assistance?",
            description: "Tell Mohsen what needs fixing or what you want to build.",
            cta: {
              text: "Chat on WhatsApp",
              href: "https://wa.me/971545406402"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-holding-bottle-bar_23-2149220921.jpg",
            imageAlt: "Direct support contact"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Let's Solve Your IT Challenge"
          formTitle="Tell Mohsen What You Need"
          fields={{
            name: "Full Name",
            email: "Work Email",
            company: "Company / Location",
            message: "Project Details or Support Need"
          }}
          placeholders={{
            name: "Your name",
            email: "mohsen.keyhan1990@gmail.com",
            company: "Company or location in UAE",
            message: "Tell Mohsen what needs fixing or what you want to build."
          }}
          submitText="Submit Request"
          sendingText="Sending request..."
          successText="Thank you. Mohsen will contact you shortly."
          errorText="Unable to send. Please contact via WhatsApp +971 54 540 6402 or email mohsen.keyhan1990@gmail.com."
          imageSrc="https://img.b2bpic.net/free-photo/male-electrician-works-switchboard-overalls-against-backdrop-emergency-lighting_169016-66784.jpg?_wi=2"
          imageAlt="Mohsen Keyhan IT infrastructure support"
          ariaLabel="Contact Mohsen Keyhan IT technical support"
        />
      </div>
    </>
  );
}
