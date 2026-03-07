"use client";

import { useAuth } from "@/lib/auth-context";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ScanFace,
  Users,
  CloudDownload,
  ShieldCheck,
  Upload,
  Cpu,
  Images,
  ArrowRight,
  Linkedin,
  Github,
} from "lucide-react";

/* ─── Animation presets ─── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/* ─── Feature & Step data ─── */
const features = [
  {
    icon: ScanFace,
    title: "AI Face Detection",
    desc: "State-of-the-art neural networks detect faces with 99.8% accuracy across lighting, angles, and expressions.",
  },
  {
    icon: Users,
    title: "Smart Grouping",
    desc: "Automatically clusters faces by unique identity — no manual tagging, no training required.",
  },
  {
    icon: CloudDownload,
    title: "Google Drive Import",
    desc: "Connect your Google Drive and import entire photo libraries in a single click.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Private",
    desc: "End-to-end encryption. Your photos never leave your control. SOC 2 compliant infrastructure.",
  },
];

const steps = [
  {
    icon: Upload,
    num: "01",
    title: "Upload Photos",
    desc: "Drag & drop or import from Google Drive. Any format, any size.",
  },
  {
    icon: Cpu,
    num: "02",
    title: "AI Processes & Groups",
    desc: "Our pipeline detects, encodes, and clusters every face automatically.",
  },
  {
    icon: Images,
    num: "03",
    title: "Browse Your Gallery",
    desc: "Explore organized galleries grouped by person. Find anyone instantly.",
  },
];

export default function LandingPage() {
  const { user, loading } = useAuth();
  const isLoggedIn = !loading && !!user;

  return (
    <div
      className="-mx-4 sm:-mx-6 lg:-mx-8 overflow-x-hidden pt-4 sm:pt-6 min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.18 0.04 240) 0%, oklch(0.10 0.02 260) 40%, oklch(0.07 0 0) 100%)",
      }}
    >
      {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
      <section className="relative min-h-[calc(100dvh-2rem)] sm:min-h-[calc(100dvh-3rem)] flex flex-col">
        {/* Atmospheric background */}
        <div className="absolute inset-0 -z-10">
          {/* Base gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.18 0.04 240) 0%, oklch(0.10 0.02 260) 40%, oklch(0.07 0 0) 100%)",
            }}
          />
          {/* Cyan accent orb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.3 }}
            className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.72 0.17 192 / 0.12) 0%, transparent 70%)",
              filter: "blur(80px)",
            }}
          />
          {/* Secondary warm accent */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 3, delay: 1 }}
            className="absolute top-[30%] right-[10%] w-[300px] h-[300px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.65 0.15 340 / 0.08) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(oklch(1 0 0 / 0.15) 1px, transparent 1px), 
                                linear-gradient(90deg, oklch(1 0 0 / 0.15) 1px, transparent 1px)`,
              backgroundSize: "64px 64px",
            }}
          />
          {/* Noise texture */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Nav bar */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative z-20 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5"
        >
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/face-me-logo.png"
              alt="Face Me"
              className="w-9 h-9 rounded-lg object-contain"
            />
            <span className="text-lg font-bold tracking-tight text-white">
              Face Me
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <Button
                asChild
                size="sm"
                className="rounded-full px-5 font-semibold"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.72 0.17 192) 0%, oklch(0.60 0.18 210) 100%)",
                  color: "oklch(0.10 0 0)",
                }}
              >
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="rounded-full text-white/70 hover:text-white hover:bg-white/5"
                >
                  <Link href="/signin">Sign In</Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="rounded-full px-5 font-semibold"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.17 192) 0%, oklch(0.60 0.18 210) 100%)",
                    color: "oklch(0.10 0 0)",
                  }}
                >
                  <Link href="/signup">Get Started</Link>
                </Button>
              </>
            )}
          </div>
        </motion.nav>

        {/* Hero content */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-24 text-center"
        >
          <motion.div variants={fadeUp}>
            <Badge
              variant="outline"
              className="mb-6 rounded-full border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-white/60 backdrop-blur-sm"
            >
              <span
                className="mr-2 inline-block w-1.5 h-1.5 rounded-full"
                style={{ background: "oklch(0.72 0.17 192)" }}
              />
              AI-powered face recognition
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-[-0.035em] text-white"
          >
            Every face.{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.17 192) 0%, oklch(0.80 0.14 180) 50%, oklch(0.65 0.20 260) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Found. Grouped.
            </span>
            <br />
            Instantly.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/50"
          >
            Upload thousands of photos and let our AI detect, recognize, and
            cluster every face — organized into browsable galleries in seconds,
            not hours.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            {isLoggedIn ? (
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 h-12 text-base font-semibold shadow-lg shadow-[oklch(0.72_0.17_192_/_0.25)]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.72 0.17 192) 0%, oklch(0.60 0.18 210) 100%)",
                  color: "oklch(0.10 0 0)",
                }}
              >
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            ) : (
              <>
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-8 h-12 text-base font-semibold shadow-lg shadow-[oklch(0.72_0.17_192_/_0.25)]"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.17 192) 0%, oklch(0.60 0.18 210) 100%)",
                    color: "oklch(0.10 0 0)",
                  }}
                >
                  <Link href="/signup">
                    Get Started Free
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="rounded-full px-8 h-12 text-base text-white/60 hover:text-white hover:bg-white/5 border border-white/10"
                >
                  <Link href="/signin">Sign In</Link>
                </Button>
              </>
            )}
          </motion.div>

          {/* Floating metric pills */}
          <motion.div
            variants={fadeUp}
            className="mt-16 flex flex-wrap justify-center gap-6 text-xs text-white/40"
          >
            {[
              "99.8% accuracy",
              "< 2s per photo",
              "End-to-end encrypted",
            ].map((stat) => (
              <span
                key={stat}
                className="flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] px-4 py-2 backdrop-blur-sm"
              >
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ background: "oklch(0.72 0.17 192)" }}
                />
                {stat}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/25">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center pt-1.5"
          >
            <div
              className="w-1 h-1.5 rounded-full"
              style={{ background: "oklch(0.72 0.17 192 / 0.6)" }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════ FEATURES ═══════════════════════════════ */}
      <section className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16">
        {/* Section background */}
        <div className="absolute inset-0 -z-10" style={{ background: "oklch(0.08 0.005 260)" }} />
        <div
          className="absolute inset-0 -z-10 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Top divider line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, oklch(0.72 0.17 192 / 0.2) 50%, transparent 100%)",
          }}
        />

        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-medium uppercase tracking-[0.25em] mb-4"
              style={{ color: "oklch(0.72 0.17 192)" }}
            >
              Capabilities
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            >
              Built for precision
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-lg mx-auto text-white/40 leading-relaxed"
            >
              Four pillars that make Face-Me the most reliable face grouping
              platform available.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-colors duration-300 hover:border-white/[0.12] hover:bg-white/[0.04]"
              >
                {/* Icon */}
                <div
                  className="mb-5 flex items-center justify-center w-11 h-11 rounded-xl border border-white/[0.08]"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.17 192 / 0.08) 0%, transparent 100%)",
                  }}
                >
                  <f.icon
                    className="w-5 h-5"
                    style={{ color: "oklch(0.72 0.17 192)" }}
                    strokeWidth={1.8}
                  />
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/35">
                  {f.desc}
                </p>
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 0%), oklch(0.72 0.17 192 / 0.06) 0%, transparent 70%)",
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ HOW IT WORKS ═══════════════════════════════ */}
      <section className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10" style={{ background: "oklch(0.065 0.003 260)" }} />
        <div
          className="absolute inset-0 -z-10 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Top divider line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, oklch(1 0 0 / 0.06) 50%, transparent 100%)",
          }}
        />

        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-medium uppercase tracking-[0.25em] mb-4"
              style={{ color: "oklch(0.72 0.17 192)" }}
            >
              Workflow
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            >
              Three steps. Zero effort.
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                variants={scaleIn}
                className="relative group"
              >
                <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 h-full">
                  {/* Step number */}
                  <span
                    className="block text-[56px] font-black leading-none tracking-tighter mb-6"
                    style={{
                      color: "transparent",
                      WebkitTextStroke: "1.5px oklch(0.72 0.17 192 / 0.2)",
                    }}
                  >
                    {s.num}
                  </span>
                  <div
                    className="mb-4 flex items-center justify-center w-10 h-10 rounded-lg"
                    style={{
                      background: "oklch(0.72 0.17 192 / 0.08)",
                      border: "1px solid oklch(0.72 0.17 192 / 0.12)",
                    }}
                  >
                    <s.icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.72 0.17 192)" }}
                      strokeWidth={1.8}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/35">
                    {s.desc}
                  </p>
                </div>
                {/* Connector line between steps (hidden on last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-white/[0.08]" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════ CTA ═══════════════════════════════ */}
      <section className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10" style={{ background: "oklch(0.08 0.005 260)" }} />
        {/* Glow behind CTA */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.72 0.17 192 / 0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Top divider line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, oklch(0.72 0.17 192 / 0.15) 50%, transparent 100%)",
          }}
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
          >
            Ready to organize
            <br />
            your photos?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-5 text-white/40 leading-relaxed"
          >
            Start for free. No credit card required. Upload your first batch
            and see the magic in under a minute.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {isLoggedIn ? (
              <Button
                asChild
                size="lg"
                className="rounded-full px-10 h-12 text-base font-semibold shadow-lg shadow-[oklch(0.72_0.17_192_/_0.2)]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.72 0.17 192) 0%, oklch(0.60 0.18 210) 100%)",
                  color: "oklch(0.10 0 0)",
                }}
              >
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            ) : (
              <Button
                asChild
                size="lg"
                className="rounded-full px-10 h-12 text-base font-semibold shadow-lg shadow-[oklch(0.72_0.17_192_/_0.2)]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.72 0.17 192) 0%, oklch(0.60 0.18 210) 100%)",
                  color: "oklch(0.10 0 0)",
                }}
              >
                <Link href="/signup">
                  Get Started Free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════ FOOTER ═══════════════════════════════ */}
      <footer className="relative px-6 sm:px-10 lg:px-16 py-10">
        <div className="absolute inset-0 -z-10" style={{ background: "oklch(0.06 0 0)" }} />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, oklch(1 0 0 / 0.06) 50%, transparent 100%)",
          }}
        />
        <div className="mx-auto max-w-6xl flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/face-me-logo.png"
                alt="Face Me"
                className="w-7 h-7 rounded-md object-contain"
              />
              <span className="text-sm font-semibold text-white/60">
                Face Me
              </span>
            </div>
            <nav className="flex items-center gap-6 text-xs text-white/30">
              <Link
                href="https://www.linkedin.com/in/shresthasujal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </Link>
              <Link
                href="https://github.com/suzalshrestha"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
                GitHub
              </Link>
              <Link
                href="/signin"
                className="hover:text-white/60 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="hover:text-white/60 transition-colors"
              >
                Sign Up
              </Link>
              <span>&copy; {new Date().getFullYear()} Face-Me</span>
            </nav>
          </div>
          <p className="text-center text-xs text-white/40">
            Made with ❤️ by Sujal Shrestha
          </p>
        </div>
      </footer>
    </div>
  );
}
