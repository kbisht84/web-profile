import { experience, education } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-cyan-400 text-sm font-mono tracking-widest uppercase mb-2">
            Career
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Experience
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 ml-[7px] hidden md:block" />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <div key={i} className="md:pl-10 relative">
                <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-cyan-500/20 border border-cyan-500/60 hidden md:block" />
                <div className="bg-white/5 border border-white/5 rounded-xl p-6 hover:border-white/10 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                      <p className="text-cyan-400 font-medium">{job.company}</p>
                    </div>
                    <div className="text-right text-sm text-slate-500">
                      <div>{job.period}</div>
                      <div>{job.location}</div>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                        <span className="text-cyan-500 mt-1 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-semibold text-white mb-6">Education</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {education.map((edu, i) => (
              <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-5">
                <p className="font-semibold text-white">{edu.degree}</p>
                <p className="text-cyan-400 text-sm mt-1">{edu.school}</p>
                <p className="text-slate-500 text-sm mt-1">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
