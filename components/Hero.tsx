import Image from "next/image";
import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center pt-16 px-6"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-in-up">
          <p className="text-cyan-400 text-sm font-mono mb-3 tracking-widest uppercase">
            Hello, I&apos;m
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
            {profile.name}
          </h1>
          <h2 className="text-xl md:text-2xl text-slate-400 mb-6">
            {profile.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed max-w-lg mb-8">
            {profile.summary}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 transition-colors"
            >
              View Projects
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded-lg hover:border-slate-400 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-slate-600 text-slate-300 rounded-lg hover:border-slate-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-2xl scale-110" />
            <Image
              src="https://avatars.githubusercontent.com/u/7827147?v=4"
              alt={profile.name}
              width={220}
              height={220}
              className="relative rounded-full border-2 border-cyan-500/30"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { value: "10+", label: "Years Exp." },
              { value: "99.9%", label: "Reliability" },
              { value: "46%", label: "Coverage" },
            ].map(({ value, label }) => (
              <div key={label} className="bg-white/5 rounded-xl px-4 py-3 border border-white/5">
                <div className="text-2xl font-bold text-cyan-400">{value}</div>
                <div className="text-xs text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
