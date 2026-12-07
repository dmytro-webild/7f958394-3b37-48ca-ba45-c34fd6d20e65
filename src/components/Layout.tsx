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
              href: "/#about"
            },
            {
              name: "About Me",
              href: "/about"
            },
            {
              name: "Architecture",
              href: "/#product"
            },
            {
              name: "Services",
              href: "/#services"
            },
            {
              name: "Showcase",
              href: "/#showcase"
            },
            {
              name: "FAQ",
              href: "/#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Chat on WhatsApp",
            href: "https://wa.me/971545406402"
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
                  text: "Windows Server & Virtualization",
                  href: "#services"
                },
                {
                  text: "Backup & Security",
                  href: "#services"
                },
                {
                  text: "Technical Support",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Me",
                  href: "/about"
                },
                {
                  text: "About Infrastructure",
                  href: "/#about"
                },
                {
                  text: "Technical Scope",
                  href: "/#product"
                },
                {
                  text: "Infrastructure Focus",
                  href: "/#showcase"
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
                  text: "Discuss Your Project",
                  href: "https://wa.me/971545406402"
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
                  text: "Chat on WhatsApp (+971 54 540 6402)",
                  href: "https://wa.me/971545406402"
                },
                {
                  text: "Ajman, UAE (Support by arrangement)",
                  href: "#contact-dark-form-card"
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
