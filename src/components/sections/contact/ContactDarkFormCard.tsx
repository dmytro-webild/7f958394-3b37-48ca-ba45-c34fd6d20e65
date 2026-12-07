import { useId, useRef } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowUpRight, Mail } from "lucide-react";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactData = { name: string; email: string; company: string; message: string };

type ContactDarkFormCardProps = {
  title: string;
  subtitle?: string;
  formTitle?: string;
  whatsappNumber?: string;
  whatsappUrl?: string;
  email?: string;
  fields?: Partial<{ name: string; email: string; company: string; message: string }>;
  placeholders?: Partial<{ name: string; email: string; company: string; message: string }>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const WhatsAppIcon = ({ className = "size-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c-.001 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.743 1.481h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const defaults = { name: "Name", email: "Email", company: "Company", message: "How can we help?" };
const hints = { name: "Your name", email: "you@email.com", company: "Your company", message: "Tell us a little about what you need." };

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const ImagePanel = ({ src, alt, reduce }: { src: string; alt: string; reduce: boolean | null }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  const go = inView && ready;
  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 72 }}
      animate={go ? { opacity: 1, y: 0 } : undefined}
      transition={spring(0.2)}
      className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[var(--radius-card)] lg:aspect-auto"
    >
      <MotionMedia
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={reduce ? false : { scale: 1.18 }}
        animate={go ? { scale: 1 } : undefined}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute inset-0 size-full object-cover"
      />
    </motion.div>
  );
};

const ContactDarkFormCard = ({
  title,
  subtitle,
  formTitle,
  whatsappNumber,
  whatsappUrl,
  email,
  fields,
  placeholders,
  submitText = "Send message",
  successText = "Thank you, we will be in touch soon.",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  onSubmit,
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: ContactDarkFormCardProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const form = useSiteForm((fields) =>
    onSubmit?.({
      name: fields.name ?? "",
      email: fields.email ?? "",
      company: fields.company ?? "",
      message: fields.message ?? "",
    }),
  );
  const labels = { ...defaults, ...fields };
  const holders = { ...hints, ...placeholders };

  const waHref = whatsappUrl || (whatsappNumber ? `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}` : undefined);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className={cn("mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-2", !imageSrc && "lg:gap-x-[clamp(2rem,6vw,6rem)]")}>
        <div className={cn("@container min-w-0 flex flex-col gap-4", imageSrc && "lg:col-span-2")}>
          <MakroTitle
            text={title}
            className={cn(
              "text-[length:min(var(--text-h1)*1.15,11cqw)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]",
              imageSrc ? "max-w-[18ch]" : "max-w-[12ch]",
            )}
          />
          {subtitle && (
            <p className="max-w-[55ch] text-[length:var(--text-body-lg)] text-muted-foreground leading-[1.6]">
              {subtitle}
            </p>
          )}
          {(waHref || email) && (
            <div className="mt-1 flex flex-wrap items-center gap-3">
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-[var(--radius-button)] bg-[#25D366] px-5 py-3 text-[length:var(--text-body)] font-medium text-white shadow-xs transition-all duration-300 hover:bg-[#20ba5a] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="size-5 fill-current" />
                  <span>WhatsApp: {whatsappNumber || "+971545406402"}</span>
                  <ArrowUpRight className="size-4 opacity-90" />
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 rounded-[var(--radius-button)] bg-card border border-border px-5 py-3 text-[length:var(--text-body)] font-medium text-foreground shadow-xs transition-all duration-300 hover:bg-muted hover:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-[0.98]"
                >
                  <Mail className="size-4.5 text-accent-foreground" />
                  <span>{email}</span>
                  <ArrowUpRight className="size-4 text-muted-foreground" />
                </a>
              )}
            </div>
          )}
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 72 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={spring(0.1)}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
        >
          {formTitle && (
            <h3 className="px-[clamp(1rem,3vw,2.25rem)] pb-[clamp(1.25rem,2.4vw,2rem)] pt-[clamp(1.25rem,2.6vw,2.25rem)] text-balance text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              {formTitle}
            </h3>
          )}
          <form onSubmit={form.onSubmit} className="flex flex-1 flex-col gap-[clamp(1.5rem,2.6vw,2.25rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1rem,3vw,2.25rem)] py-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground">
            {form.honeypot}
            <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.6vw,2.25rem)] sm:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-name`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                  {labels.name}
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={holders.name}
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-email`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                  {labels.email}
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={holders.email}
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                />
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor={`${uid}-company`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                {labels.company}
              </label>
              <input
                id={`${uid}-company`}
                name="company"
                autoComplete="organization"
                placeholder={holders.company}
                disabled={form.sent}
                className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                {labels.message}
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                placeholder={holders.message}
                disabled={form.sent}
                className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
              />
            </div>
            <div className="mt-auto flex flex-col gap-3">
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary w-full disabled:cursor-default disabled:opacity-60">
                {form.sending ? sendingText : form.failed ? errorText : submitText}
              </button>
              <AnimatePresence>
                {form.sent && (
                  <motion.p
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring()}
                    className="text-center text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]"
                  >
                    {successText}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
        {imageSrc && <ImagePanel src={imageSrc} alt={imageAlt} reduce={reduce} />}
      </div>
    </section>
  );
};

export default ContactDarkFormCard;
