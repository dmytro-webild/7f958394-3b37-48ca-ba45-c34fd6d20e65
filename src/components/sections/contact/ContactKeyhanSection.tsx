import { Mail, MessageCircle, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useSiteForm } from "@/components/kit/submitForm";

export default function ContactKeyhanSection() {
  const form = useSiteForm();

  const inputStyle =
    "w-full border-0 border-b border-border/30 bg-transparent py-2.5 text-sm font-body text-foreground outline-none transition-colors duration-300 placeholder:text-foreground/30 focus:border-accent disabled:opacity-50";

  return (
    <section id="contact" aria-label="Contact Keyhan IT" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden border-t border-border/20">
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {/* Section Header */}
        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
          07 / Direct Infrastructure Line
        </p>
        <h2 className="max-w-[20em] text-center text-[length:var(--text-h1)] font-heading leading-[0.9] tracking-[0.01em] uppercase text-foreground mb-4">
          Let's Build Your Next Infrastructure
        </h2>
        <p className="max-w-[36rem] text-center text-[length:var(--text-body)] font-body leading-[1.5] text-foreground/75">
          Discuss your IT infrastructure, schedule a network assessment, or request emergency technical support.
        </p>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid w-full grid-cols-1 gap-x-[clamp(2rem,5vw,4rem)] gap-y-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-12 items-start">
          {/* Left Side Contact Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <a
              href="https://wa.me/971545406402"
              target="_blank"
              rel="noopener noreferrer"
              className="group kit-card flex items-start gap-4 p-6 border border-border hover:border-accent transition-all duration-300"
            >
              <div className="size-10 bg-card border border-border flex items-center justify-center text-accent shrink-0 group-hover:scale-105 transition-transform">
                <MessageCircle className="size-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-accent uppercase tracking-widest">Fastest Response</span>
                <h3 className="text-base font-heading uppercase tracking-wide text-foreground group-hover:text-accent transition-colors mt-0.5">
                  WhatsApp Direct
                </h3>
                <p className="text-sm font-mono text-foreground/80 mt-1">+971 54 540 6402</p>
                <p className="text-xs font-body text-foreground/50 mt-1">Instant messaging for consultations &amp; emergencies</p>
              </div>
            </a>

            <a
              href="mailto:mohsen.keyhan1990@gmail.com"
              className="group kit-card flex items-start gap-4 p-6 border border-border hover:border-accent transition-all duration-300"
            >
              <div className="size-10 bg-card border border-border flex items-center justify-center text-accent shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="size-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-accent uppercase tracking-widest">Email Inquiry</span>
                <h3 className="text-base font-heading uppercase tracking-wide text-foreground group-hover:text-accent transition-colors mt-0.5">
                  Email Consultation
                </h3>
                <p className="text-sm font-mono text-foreground/80 mt-1">mohsen.keyhan1990@gmail.com</p>
                <p className="text-xs font-body text-foreground/50 mt-1">Send project specifications or scope documents</p>
              </div>
            </a>

            <div className="kit-card flex items-start gap-4 p-6 border border-border">
              <div className="size-10 bg-card border border-border flex items-center justify-center text-accent shrink-0">
                <MapPin className="size-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-foreground/50 uppercase tracking-widest">Base Location</span>
                <h3 className="text-base font-heading uppercase tracking-wide text-foreground mt-0.5">
                  Ajman, United Arab Emirates
                </h3>
                <p className="text-xs font-body text-foreground/50 mt-1">On-site support by arrangement in Ajman, Dubai, &amp; Sharjah</p>
              </div>
            </div>
          </div>

          {/* Right Side Form Card */}
          <div className="lg:col-span-7">
            <div className="kit-card p-[clamp(1.5rem,3vw,2.5rem)] border border-border">
              <h3 className="text-xl font-heading uppercase tracking-wide text-foreground mb-1">
                Send an Inquiry
              </h3>
              <p className="text-xs font-mono text-foreground/50 mb-6 uppercase tracking-wider">
                Direct response from Mohsen Keyhan
              </p>

              <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-foreground/60">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Mohsen Keyhan"
                      disabled={form.sent}
                      className={inputStyle}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-foreground/60">
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder=""
                      disabled={form.sent}
                      className={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-foreground/60">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+971 54 540 6402"
                      disabled={form.sent}
                      className={inputStyle}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-foreground/60">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="e.g. Enterprise Ltd"
                      disabled={form.sent}
                      className={inputStyle}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-foreground/60">
                    Message / Infrastructure Needs <span className="text-accent">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Describe your networking, server, VMware, backup, or IT support requirements..."
                    disabled={form.sent}
                    className={`${inputStyle} resize-none`}
                  />
                </div>

                {form.sent && (
                  <div className="p-4 bg-card border border-accent flex items-center gap-3 text-accent text-xs font-mono uppercase">
                    <CheckCircle2 className="size-5 shrink-0 text-accent" />
                    <span>Thank you! Your message has been sent successfully. We will reach out shortly.</span>
                  </div>
                )}

                {form.failed && (
                  <div className="p-4 bg-card border border-destructive flex items-center gap-3 text-destructive text-xs font-mono uppercase">
                    <AlertCircle className="size-5 shrink-0 text-destructive" />
                    <span>{form.error || "Unable to send message. Please try again or contact via WhatsApp."}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  className="btn-primary min-h-[3rem] w-full text-center justify-center mt-2 disabled:opacity-50 cursor-pointer"
                >
                  <span className="btn-label flex items-center justify-center gap-2">
                    {form.sending ? "Sending Inquiry..." : "Submit Inquiry"}
                    {!form.sending && <Send className="size-4" />}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
