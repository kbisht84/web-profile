import { profile } from "@/data/resume";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-cyan-400 text-sm font-mono tracking-widest uppercase mb-2">
          Get in touch
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Let&apos;s Work Together
        </h2>
        <p className="text-slate-400 mb-10">
          Open to new opportunities, consulting engagements, and interesting
          collaborations. Feel free to reach out.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-slate-600 text-slate-300 rounded-lg hover:border-slate-400 hover:text-white transition-colors"
          >
            LinkedIn Profile
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 text-slate-600 text-sm">
          <span>{profile.location}</span>
          <span>·</span>
          <span>{profile.phone}</span>
        </div>
      </div>
    </section>
  );
}
