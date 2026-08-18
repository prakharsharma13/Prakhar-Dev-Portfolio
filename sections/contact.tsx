"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Send, MapPin, Clock, FileText, Phone, Loader2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";
import { SITE, SOCIALS } from "@/constants/site";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be blocked; ignore */
    }
  };

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio message from ${name || "someone"}`);
    const body = encodeURIComponent(`${message}\n\n- ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // FormSubmit delivers the message straight to my inbox - no backend.
      const res = await fetch(
        `https://formsubmit.co/ajax/${SITE.email}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio message from ${name}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );
      const data = await res.json();
      if (res.ok && (data.success === true || data.success === "true")) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
        setTimeout(() => setStatus("idle"), 4000);
        return;
      }
      throw new Error("send failed");
    } catch {
      // Never lose the message - fall back to the visitor's mail client.
      mailtoFallback();
      setStatus("idle");
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left - pitch + details */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Contact"
              title="Let's build something great."
              description="Have an idea, a role, or a hard problem? I'd love to hear about it."
            />

            {/* Availability + response time */}
            <Reveal delay={0.05} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="flex items-center gap-2 text-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Currently available
              </span>
              <span className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-3.5" /> Usually replies within 24 hours
              </span>
            </Reveal>

            <Reveal delay={0.1} className="mt-7 space-y-3">
              <button
                type="button"
                onClick={copyEmail}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-border bg-white/[0.02] px-5 py-4 text-left transition-colors hover:border-white/15"
              >
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/60">
                    Email
                  </span>
                  <span className="mt-0.5 block text-foreground">{SITE.email}</span>
                </span>
                <span className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:text-foreground">
                  {copied ? (
                    <Check className="size-4 text-accent-blue" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </span>
              </button>

              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-white/[0.02] px-5 py-4 transition-colors hover:border-white/15"
              >
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/60">
                    Phone
                  </span>
                  <span className="mt-0.5 block text-foreground">{SITE.phone}</span>
                </span>
                <span className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:text-foreground">
                  <Phone className="size-4" />
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-border bg-white/[0.02] px-5 py-4">
                <MapPin className="size-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {SITE.location}
                </span>
              </div>

              <div className="flex gap-2 pt-1">
                {[
                  { href: SOCIALS.github, Icon: SiGithub, label: "GitHub" },
                  { href: SOCIALS.linkedin, Icon: FaLinkedinIn, label: "LinkedIn" },
                  { href: SITE.resumeUrl, Icon: FileText, label: "Resume" },
                ].map(({ href, Icon, label }) => (
                  <Magnetic key={label} strength={0.4}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      {...(label === "Resume"
                        ? { download: "Prakhar_Sharma_Resume.pdf" }
                        : {})}
                      className="grid size-11 place-items-center rounded-full border border-border bg-white/[0.02] text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
                    >
                      <Icon className="size-4" />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right - form */}
          <Reveal delay={0.15}>
            <form
              onSubmit={onSubmit}
              className="surface flex flex-col gap-4 rounded-3xl p-6 sm:p-8"
            >
              <Field label="Name">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="input"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input"
                />
              </Field>
              <Field label="Message">
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about it…"
                  className="input resize-none"
                />
              </Field>

              <Magnetic>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === "sending"}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {status === "sent" ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="flex items-center gap-2"
                      >
                        <Check className="size-4" /> Message sent - thank you!
                      </motion.span>
                    ) : status === "sending" ? (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="flex items-center gap-2"
                      >
                        <Loader2 className="size-4 animate-spin" /> Sending…
                      </motion.span>
                    ) : (
                      <motion.span
                        key="send"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="flex items-center gap-2"
                      >
                        <Send className="size-4" /> Send message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>
              </Magnetic>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground/70">
        {label}
      </span>
      {children}
    </label>
  );
}
