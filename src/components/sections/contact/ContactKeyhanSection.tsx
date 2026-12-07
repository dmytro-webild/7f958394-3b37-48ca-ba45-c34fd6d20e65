import { Mail, MessageCircle, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useSiteForm } from "@/components/kit/submitForm";

export default function ContactKeyhanSection() {
  const form = useSiteForm();

  return (
    <section id="contact" aria-label="Contact Keyhan IT" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {/* Section Header */}
        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 mb-3">
          Direct Infrastructure Line
        </p>
        <TerminalTitleSweep
          text="Get in Touch with Keyhan IT"
          className="max-w-[18em] text-balance text-center text-[length:var(--text-h1)] font-heading leading-none tracking-[-0.05em] text-slate-50"
        />
        <p className="mt-4 max-w-[40rem] text-pretty text-center text-[length:var(--text-body)] leading-[1.45] text-slate-300">
          Discuss your IT infrastructure, schedule a network assessment, or request emergency technical support.
        </p>

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid w-full grid-cols-1 gap-x-[clamp(2rem,6vw,5rem)] gap-y-[clamp(2rem,6vw,4rem)] lg:grid-cols-12 items-start">
          {/* Left Side Contact Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <a
              href="https://wa.me/971545406402"
              target="_blank"
              rel="noopener noreferrer"
              className="group kit-card flex items-start gap-4 p-6 bg-[#0d1526] border border-sky-500/20 hover:border-sky-400 transition-all duration-300"
            >
              <div className="size-11 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
                <MessageCircle className="size-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-widest">Fastest Response</span>
                <h3 className="text-base font-heading font-medium text-slate-100 group-hover:text-emerald-300 transition-colors mt-0.5">
                  WhatsApp Direct
                </h3>
                <p className="text-sm font-mono text-slate-300 mt-1">+971 54 540 6402</p>
                <p className="text-xs text-slate-400 mt-1">Instant messaging for consultations &amp; emergencies</p>
              </div>
            </a>

            <a
              href="mailto:mohsen.keyhan1990@gmail.com"
              className="group kit-card flex items-start gap-4 p-6 bg-[#0d1526] border border-sky-500/20 hover:border-sky-400 transition-all duration-300"
            >
              <div className="size-11 rounded-xl bg-sky-950/60 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform shrink-0">
                <Mail className="size-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-sky-400 uppercase tracking-widest">Email Inquiry</span>
                <h3 className="text-base font-heading font-medium text-slate-100 group-hover:text-sky-300 transition-colors mt-0.5">
                  Email Consultation
                </h3>
                <p className="text-sm font-mono text-slate-300 mt-1">mohsen.keyhan1990@gmail.com</p>
                <p className="text-xs text-slate-400 mt-1">Send project specifications or scope documents</p>
              </div>
            </a>

            <div className="kit-card flex items-start gap-4 p-6 bg-[#0d1526] border border-sky-500/20">
              <div className="size-11 rounded-xl bg-sky-950/60 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
                <MapPin className="size-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-slate-400 uppercase tracking-widest">Base Location</span>
                <h3 className="text-base font-heading font-medium text-slate-100 mt-0.5">
                  Ajman, United Arab Emirates
                </h3>
                <p className="text-xs text-slate-400 mt-1">On-site support by arrangement in Ajman, Dubai, &amp; Sharjah</p>
              </div>
            </div>
          </div>

          {/* Right Side Dark Terminal Form Card */}
          <div className="lg:col-span-7">
            <div className="relative min-w-0 rounded-[calc(var(--radius-card)*0.8)] bg-deep p-[clamp(1.5rem,3.4vw,2.75rem)] text-deep-foreground border border-sky-500/20 shadow-2xl">
              <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />

              <h3 className="text-xl font-heading font-medium text-slate-100 mb-2">
                Send an Inquiry
              </h3>
              <p className="text-xs text-slate-400 mb-6 font-mono">
                Fill out the details below for a direct response from Mohsen Keyhan.
              </p>

              <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-xs font-mono text-slate-300">
                      Your Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Mohsen Keyhan"
                      disabled={form.sent}
                      className="w-full border-0 border-b border-sky-500/25 bg-transparent pb-2 pt-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-xs font-mono text-slate-300">
                      Email Address <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder=""
                      disabled={form.sent}
                      className="w-full border-0 border-b border-sky-500/25 bg-transparent pb-2 pt-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-xs font-mono text-slate-300">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+971 54 540 6402"
                      disabled={form.sent}
                      className="w-full border-0 border-b border-sky-500/25 bg-transparent pb-2 pt-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-2">
                    <label className="text-xs font-mono text-slate-300">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="e.g. Enterprise Ltd"
                      disabled={form.sent}
                      className="w-full border-0 border-b border-sky-500/25 bg-transparent pb-2 pt-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <label className="text-xs font-mono text-slate-300">
                    Message / Infrastructure Needs <span className="text-sky-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Describe your networking, server, VMware, backup, or IT support requirements..."
                    disabled={form.sent}
                    className="w-full resize-none border-0 border-b border-sky-500/25 bg-transparent pb-2 pt-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400 disabled:opacity-60"
                  />
                </div>

                {form.sent && (
                  <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center gap-3 text-emerald-300 text-xs font-mono">
                    <CheckCircle2 className="size-5 shrink-0 text-emerald-400" />
                    <span>Thank you! Your message has been sent successfully. We will reach out shortly.</span>
                  </div>
                )}

                {form.failed && (
                  <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/30 flex items-center gap-3 text-red-300 text-xs font-mono">
                    <AlertCircle className="size-5 shrink-0 text-red-400" />
                    <span>{form.error || "Unable to send message. Please try again or contact via WhatsApp."}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  className="btn-primary min-h-[3.25rem] w-full text-center justify-center mt-2 disabled:opacity-60 cursor-pointer"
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
