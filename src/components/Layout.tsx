import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Keyhan Network Security"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Architecture",
              href: "#product"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Showcase",
              href: "#showcase"
            },
            {
              name: "Clients",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          cta={{
            text: "Request Support",
            href: "#contact"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="glow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Keyhan Network Security"
          wordmark="Keyhan."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Networking & Wi-Fi",
                  href: "#services"
                },
                {
                  text: "Servers & Virtualization",
                  href: "#services"
                },
                {
                  text: "Network Security",
                  href: "#services"
                },
                {
                  text: "VoIP Telephony",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Engineering",
                  href: "#about"
                },
                {
                  text: "Core Infrastructure",
                  href: "#product"
                },
                {
                  text: "Client Reviews",
                  href: "#customers"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Technical FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Request Support",
                  href: "#contact"
                },
                {
                  text: "Network Audit",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "mohsen.keyhan1990@gmail.com",
                  href: "mailto:mohsen.keyhan1990@gmail.com"
                },
                {
                  text: "WhatsApp: +971 54 540 6402",
                  href: "https://wa.me/971545406402"
                },
                {
                  text: "Direct Support",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Keyhan Network Security. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
