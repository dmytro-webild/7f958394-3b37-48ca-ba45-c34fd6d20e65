import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesStackingTilesMakro from "@/components/sections/features/FeaturesStackingTilesMakro";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import LiquidGlassCarouselSection from "@/components/sections/showcase/LiquidGlassCarouselSection";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="Keyhan Network Security"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="IT Infrastructure & Security"
          title="Keep your business connected and secured"
          description="Keyhan Network Security designs, builds, and maintains enterprise networks, firewalls, servers, and multi-site IT support."
          primaryButton={{
            text: "Explore services",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/server-infrastructure-systems-delivering-ai-automation-cloud-storage_482257-124360.jpg"
          imageAlt="server room infrastructure"
          introDelay={1.2}
          kpis={[
            {
              label: "Firewalls deployed",
              value: "150+",
              delta: "+15%",
              trend: [
                20,
                40,
                60,
                90,
                120,
                150
              ]
            },
            {
              label: "Networks active",
              value: "85+",
              delta: "+12%"
            },
            {
              label: "Support hours",
              value: "5,000+",
              trend: [
                1000,
                2000,
                3000,
                4000,
                5000
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Keyhan Network Security delivers hands-on engineering for your IT infrastructure, combining hardware deployment with active server administration."
          items={[
            {
              icon: "network",
              title: "Network Architecture",
              description: "Design, switch deployment, VLAN segmentation, and enterprise Wi-Fi configuration."
            },
            {
              icon: "server",
              title: "Server & Virtualization",
              description: "Windows Server management, Active Directory, Group Policy, and VMware deployment."
            },
            {
              icon: "shield-check",
              title: "Security & Backups",
              description: "Firewall configuration, VPN access, Dahua CCTV, and Veeam disaster recovery."
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="FeaturesStackingTilesMakro" data-webild-section-id="FeaturesStackingTilesMakro-1" data-section="product" data-tone="card">
        <FeaturesStackingTilesMakro
          items={[
            {
              tag: "Networking",
              icon: "wifi",
              title: "Enterprise networking and business Wi-Fi",
              description: "Network design, installation, switches, VLANs, and high-density business Wi-Fi using UniFi, MikroTik, and HP hardware.",
              note: "Over 85 networks configured",
              imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67805.jpg",
              imageAlt: "Male electrician in uniform working in a switchboard electricity"
            },
            {
              tag: "Virtualization",
              icon: "layers",
              title: "VMware deployment and server migration",
              description: "Complete VMware deployment, virtual machine management, and zero-downtime server migrations for peak operational uptime.",
              note: "400+ VMware environments deployed",
              imageSrc: "https://img.b2bpic.net/free-photo/intricate-3d-cross-with-bright-lights_23-2151004923.jpg",
              imageAlt: "Intricate 3d cross with bright lights"
            },
            {
              tag: "Security",
              icon: "shield",
              title: "Firewall defense and remote access",
              description: "Precision firewall configuration, encrypted VPNs, secure remote access, and isolated network segmentation for total protection.",
              note: "150+ enterprise firewalls deployed",
              imageSrc: "https://img.b2bpic.net/free-photo/electrician-overalls-focused-work-switchboard-with-fuses-using-tablet_169016-66862.jpg",
              imageAlt: "Electrician in overalls focused on work in switchboard with fuses using tablet"
            },
            {
              tag: "Support",
              icon: "wrench",
              title: "Workstation setup and multi-site support",
              description: "On-site and remote troubleshooting, workstation deployment, and multi-site IT infrastructure management for growing businesses.",
              note: "5,000+ support hours logged",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-working-computer-with-green-monitor-office-worker_482257-32814.jpg",
              imageAlt: "Businessman working on a computer with green monitor. Office worker"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Technical Services"
          title="Technical scope"
          description="End-to-end IT implementations for offices, warehouses, and multi-branch networks."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/close-up-shot-device-data-center_482257-110744.jpg"
          items={[
            {
              tag: "Telephony",
              title: "VoIP telephony solutions",
              description: "Grandstream gateway setup, IP phone provisioning, and call troubleshooting.",
              tags: [
                "Grandstream",
                "IP Phones",
                "Gateways",
                "SIP Trunking"
              ]
            },
            {
              title: "Networks configured",
              description: "Custom enterprise network deployments across multi-site infrastructures.",
              value: "85+",
              valueLabel: "networks deployed"
            },
            {
              title: "CCTV and access control",
              description: "Dahua and Hikvision cameras, NVR configuration, and electronic badge security.",
              imageSrc: "https://img.b2bpic.net/free-photo/smart-home-tablet-wall_23-2149036895.jpg",
              imageAlt: "Smart home tablet on the wall"
            },
            {
              title: "Server administration",
              description: "Active Directory, Group Policy, DNS, DHCP, and Windows Server setup.",
              rows: [
                {
                  label: "Active Directory",
                  value: "Managed"
                },
                {
                  label: "Veeam Backup",
                  value: "Verified"
                },
                {
                  label: "VMware Hosts",
                  value: "Active"
                }
              ]
            },
            {
              title: "Network security",
              description: "Firewall rules, secure VPN access, and VLAN traffic segmentation.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-ethernet-switch_23-2148323497.jpg",
              imageAlt: "Man working on an ethernet switch"
            },
            {
              title: "Disaster recovery",
              description: "Veeam setup, automated backup monitoring, and regular recovery testing.",
              value: "400+",
              valueLabel: "VMware servers backed up"
            }
          ]}
        />
      </div>

      <div id="showcase" data-webild-section="LiquidGlassCarouselSection" data-webild-section-id="LiquidGlassCarouselSection-1" data-section="showcase" data-tone="card">
        <LiquidGlassCarouselSection
          tag="Deployment Portfolio"
          title="Infrastructure & security in motion"
          highlight="security in motion"
          description="Slide through live key deployments across enterprise Wi-Fi networks, VMware clusters, firewall defense systems, and CCTV security installations."
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Client Success"
          title="Proven network stability and security"
          items={[
            {
              company: "Apex Logistics",
              quote: "Keyhan rebuilt our entire network and switched us over to VMware with zero downtime during office hours. Their response time when hardware fails is outstanding.",
              name: "Abigail Walsh",
              role: "Operations Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiley-woman-talking-phone_23-2149442320.jpg",
              stats: [
                {
                  label: "Migration downtime",
                  value: "0 hours"
                },
                {
                  label: "Support hours logged",
                  value: "5,000+"
                }
              ]
            },
            {
              company: "Crestline Health",
              quote: "Their team configured our Active Directory, VLANs, and Veeam backup architecture. Disaster recovery tests pass without a hitch every quarter.",
              name: "Jessica Price",
              role: "IT Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-office-worker-woman-sitting-office-desk-using-laptop-computer-looking-camera-smiling-cheerfully-working-bright-office_141793-21260.jpg",
              stats: [
                {
                  label: "VMware environments",
                  value: "400+"
                },
                {
                  label: "Backup test success",
                  value: "100%"
                }
              ]
            },
            {
              company: "Summit Tech",
              quote: "From Hikvision CCTV deployment to Grandstream VoIP gateways, Keyhan secured our multi-site locations and streamlined our enterprise telephony.",
              name: "Owen Murphy",
              role: "Head of Infrastructure",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-smiling-stylish-hipster-lambersexual-model-sexy-man-dressed-tshirt-jeans-fashion-male-isolated-blue-wall-studio_158538-26735.jpg",
              stats: [
                {
                  label: "Firewalls deployed",
                  value: "150+"
                },
                {
                  label: "Networks configured",
                  value: "85+"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Questions"
          title="Before you work"
          highlight="with us"
          items={[
            {
              title: "Do you provide on-site support?",
              description: "Yes, we handle physical installation, cabling, and on-site troubleshooting alongside remote support across San Francisco and multi-site locations."
            },
            {
              title: "Which networking brands do you support?",
              description: "We specialize in UniFi, MikroTik, and HP switches, along with Dahua, Hikvision, and Grandstream equipment."
            },
            {
              title: "How do you handle backup and recovery?",
              description: "We set up Veeam backup routines, monitor job execution, and perform periodic restore testing to ensure data can be recovered."
            },
            {
              title: "Can you manage Active Directory and VMware?",
              description: "Yes, we handle Windows Server administration, Active Directory, DNS, DHCP, and full VMware virtual machine deployment and management."
            },
            {
              title: "What firewall and VPN security options do you deploy?",
              description: "We configure enterprise firewall appliances, establish secure VPN tunnels, implement network segmentation, and enable safe remote access for employees."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Need technical assistance?",
            description: "Speak directly with Owen Murphy for server and firewall consultations.",
            cta: {
              text: "Get support",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-holding-bottle-bar_23-2149220921.jpg",
            imageAlt: "Close up man holding bottle at bar"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact">
        <ContactDarkFormCard
          title="Speak Directly with an IT Engineer"
          subtitle="Connect with Mohsen Keyhan directly on WhatsApp or send us a message for network & security support."
          whatsappNumber="+971545406402"
          whatsappUrl="https://wa.me/971545406402"
          email="mohsen.keyhan1990@gmail.com"
          formTitle="Send Us a Message"
          fields={{
            name: "Full Name",
            email: "Work Email",
            company: "Company Name",
            message: "Project Details or Support Need"
          }}
          placeholders={{
            name: "e.g. Mohsen Keyhan",
            email: "mohsen.keyhan1990@gmail.com",
            company: "e.g. Enterprise Solutions",
            message: "Describe your network, firewall, or IT infrastructure requirements"
          }}
          submitText="Submit Request"
          sendingText="Sending request..."
          successText="Thank you. An engineer will contact you shortly."
          errorText="Unable to send. Please try again or message via WhatsApp."
          imageSrc="https://img.b2bpic.net/free-photo/male-electrician-works-switchboard-overalls-against-backdrop-emergency-lighting_169016-66784.jpg"
          imageAlt="A male electrician works in a switchboard in overalls against the backdrop of emergency lighting"
          ariaLabel="Contact Keyhan Network Security technical team"
        />
      </div>
    </>
  );
}
