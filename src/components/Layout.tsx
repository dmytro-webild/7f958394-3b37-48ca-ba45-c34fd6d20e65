import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  const logoUrl = "https://storage.googleapis.com/webild/users/user_3N8RdR5YwzRMW7WPphcKiDpWETi/uploaded-1796637210380-3vmder7i.png";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-[#080c14] text-slate-100 selection:bg-sky-500 selection:text-slate-950">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Keyhan IT"
          logoSrc={logoUrl}
          navItems={[
            { name: "Services", href: "#services" },
            { name: "Problems We Solve", href: "#problems" },
            { name: "Process", href: "#process" },
            { name: "Engagement", href: "#engagement" },
            { name: "About", href: "#about" },
            { name: "FAQ", href: "#faq" },
            { name: "Contact", href: "#contact" },
          ]}
          cta={{
            text: "Discuss IT Needs",
            href: "https://wa.me/971545406402",
          }}
          introDelay={0.2}
        />
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer data-webild-section="Footer" data-section="footer" className="bg-[#05080f] border-t border-sky-500/15">
        <FooterTrayWordmark
          brand="Keyhan IT"
          logoSrc={logoUrl}
          wordmark="Keyhan IT."
          columns={[
            {
              title: "Services",
              links: [
                { text: "Networking & Wi-Fi", href: "#services" },
                { text: "Windows Server & AD", href: "#services" },
                { text: "VMware Virtualization", href: "#services" },
                { text: "Veeam Backup & Recovery", href: "#services" },
                { text: "Firewall & Security", href: "#services" },
              ],
            },
            {
              title: "Company",
              links: [
                { text: "Problems We Solve", href: "#problems" },
                { text: "Our Methodology", href: "#process" },
                { text: "Engagement Models", href: "#engagement" },
                { text: "About Keyhan IT", href: "#about" },
              ],
            },
            {
              title: "Direct Contact",
              links: [
                { text: "WhatsApp: +971 54 540 6402", href: "https://wa.me/971545406402" },
                { text: "mohsen.keyhan1990@gmail.com", href: "mailto:mohsen.keyhan1990@gmail.com" },
                { text: "Location: Ajman, UAE", href: "#contact" },
                { text: "Schedule Assessment", href: "https://wa.me/971545406402" },
              ],
            },
          ]}
          copyright="© 2026 Keyhan IT. All rights reserved. Specialist-led IT infrastructure in Ajman, UAE."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
