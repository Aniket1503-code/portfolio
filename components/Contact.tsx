"use client";

import { useState } from "react";
import { CheckCircle2, Copy, Download, Globe, Loader2, Mail, Send } from "lucide-react";
import { asset, profile } from "@/lib/content";
import { GitHubIcon, LinkedInIcon, Reveal } from "./ui";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const reasons = ["Full-time role", "Consulting / project engagement", "ERP implementation inquiry", "Something else"];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company_website")) return; // honeypot

    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const reason = String(data.get("reason") || "");
    const message = String(data.get("message") || "");

    if (profile.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(profile.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, reason, message, _subject: `Portfolio: ${reason} from ${name}` }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    // No form service configured: open the visitor's email client with everything pre-filled.
    const subject = encodeURIComponent(`${reason}: ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
      <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-ink-800 via-ink-900 to-[#140f2b] p-6 sm:p-10 lg:p-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet/15 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-electric/15 blur-3xl" aria-hidden />

        <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">09 · Contact</p>
            <h2 id="contact-title" className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let&apos;s transform business challenges into scalable ERP solutions.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              I&apos;m open to ERP implementation, functional and techno-functional consulting, business analysis, solution consulting, presales
              and project delivery roles, as well as consulting engagements.
            </p>

            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyan" aria-hidden />
                <a href={`mailto:${profile.email}`} className="text-white hover:text-cyan">
                  {profile.email}
                </a>
                <button onClick={copyEmail} className="rounded-md border border-line p-1 text-muted hover:text-white" aria-label="Copy email address">
                  {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-cyan" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </li>
              <li className="flex items-center gap-3">
                <LinkedInIcon className="h-4 w-4 text-cyan" />
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:text-cyan">
                  linkedin.com/in/aniket-dabade
                </a>
              </li>
              {profile.github && (
                <li className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-cyan" />
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-cyan">
                    {profile.github.replace(/^https?:\/\//, "")}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-cyan" aria-hidden />
                <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="text-white hover:text-cyan">
                  {profile.portfolio.replace(/^https?:\/\//, "")}
                </a>
              </li>
            </ul>

            <a href={asset(profile.resumePdf)} download className="mt-8 inline-flex items-center gap-2 rounded-xl border border-line bg-white/[0.05] px-5 py-3 text-sm font-medium text-white transition hover:border-electric/60">
              <Download className="h-4 w-4" aria-hidden /> Download resume (PDF)
            </a>
          </div>

          <form onSubmit={onSubmit} className="glass rounded-2xl p-5 sm:p-6" noValidate={false}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" autoComplete="name" required />
              <Field label="Email" name="email" type="email" autoComplete="email" required />
            </div>
            <label className="mt-4 block text-xs text-muted">
              I&apos;m reaching out about
              <select name="reason" className="mt-1.5 w-full rounded-lg border border-line bg-ink-900 px-3 py-2.5 text-sm text-white focus:border-electric focus:outline-none">
                {reasons.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-xs text-muted">
              Message
              <textarea
                name="message"
                required
                minLength={10}
                rows={5}
                className="mt-1.5 w-full resize-y rounded-lg border border-line bg-ink-900 px-3 py-2.5 text-sm text-white placeholder:text-muted/60 focus:border-electric focus:outline-none"
                placeholder="A few lines about the role, project or ERP challenge…"
              />
            </label>
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-medium text-white transition hover:bg-[#6a9cff] disabled:opacity-60"
            >
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p className="mt-3 min-h-[1.25rem] text-center text-xs" role="status" aria-live="polite">
              {status === "sent" && <span className="text-cyan">Thanks! Your message has been sent. I&apos;ll get back to you soon.</span>}
              {status === "mailto" && <span className="text-mist">Your email app should open with the message ready to send.</span>}
              {status === "error" && (
                <span className="text-amber">
                  Something went wrong. Please email me directly at{" "}
                  <a className="underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </form>
        </div>
      </Reveal>
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-xs text-muted">
      {label}
      <input {...props} className="mt-1.5 w-full rounded-lg border border-line bg-ink-900 px-3 py-2.5 text-sm text-white focus:border-electric focus:outline-none" />
    </label>
  );
}
