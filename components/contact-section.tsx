import { Github, Globe2, Mail } from "lucide-react";

export function ContactSection({ dark }: { dark: boolean }) {
  return (
    <footer
      className={`rounded-[2rem] border p-6 ${
        dark ? "border-white/10 bg-white/[0.045]" : "border-sky-100 bg-white/70"
      }`}
    >
      <h2 className="text-2xl font-semibold">Contact Me</h2>
      <div className="mt-5 grid gap-3 text-sm md:grid-cols-3">
        <a
          className={`flex items-center gap-3 rounded-2xl p-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${
            dark
              ? "hover:bg-white/[0.08] focus-visible:ring-cyan-200/60"
              : "hover:bg-black/5 focus-visible:ring-sky-300/80"
          }`}
          href="mailto:mmdbaharlou@gmail.com"
        >
          <Mail className="size-4" />
          mmdbaharlou@gmail.com
        </a>
        <a
          className={`flex items-center gap-3 rounded-2xl p-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${
            dark
              ? "hover:bg-white/[0.08] focus-visible:ring-cyan-200/60"
              : "hover:bg-black/5 focus-visible:ring-sky-300/80"
          }`}
          href="https://baharlou-mohammad-portfolio.com"
          target="_blank"
          rel="noreferrer"
        >
          <Globe2 className="size-4" />
          Portfolio
        </a>
        <a
          className={`flex items-center gap-3 rounded-2xl p-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${
            dark
              ? "hover:bg-white/[0.08] focus-visible:ring-cyan-200/60"
              : "hover:bg-black/5 focus-visible:ring-sky-300/80"
          }`}
          href="https://github.com/mBaharlou"
          target="_blank"
          rel="noreferrer"
        >
          <Github className="size-4" />
          mBaharlou
        </a>
      </div>
    </footer>
  );
}
