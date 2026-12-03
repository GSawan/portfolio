import React from "react";
import { Award, GraduationCap } from "lucide-react";

export function EducationAwards() {
  return (
    <section id="awards" className="py-20">
      <div className="mb-12 text-center">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Education &amp;{" "}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Achievements
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
          Academic foundation in Computer Science paired with national AI rankings and DSA mastery.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Education Timeline */}
        <div className="space-y-5 border-l-2 border-purple-500/40 pl-6">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-purple-300">
            <GraduationCap className="h-4 w-4" />
            <span>Academic Background</span>
          </div>

          {[
            {
              school: "Lovely Professional University",
              date: "Aug ’23 – Present",
              detail: "B.Tech – Computer Science & Engineering · Phagwara, Punjab",
              score: "CGPA: 7.61",
            },
            {
              school: "Ashram Public School",
              date: "Mar ’21 – May ’23",
              detail: "Intermediate (PCM) · Kakinada, Andhra Pradesh",
              score: "77.8%",
            },
            {
              school: "Subhaniketan School",
              date: "Mar ’19 – May ’21",
              detail: "Matriculation · Kakinada, Andhra Pradesh",
              score: "78.2%",
            },
          ].map((edu) => (
            <div key={edu.school} className="glass-panel relative rounded-2xl p-5">
              <span className="absolute top-6 -left-[31px] h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_14px_#a855f7]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-white">{edu.school}</h3>
                <span className="font-mono-tech text-xs font-semibold text-cyan-300">{edu.date}</span>
              </div>
              <p className="mt-1.5 text-sm text-slate-300">
                {edu.detail} · <strong className="text-white">{edu.score}</strong>
              </p>
            </div>
          ))}
        </div>

        {/* Awards & Certifications */}
        <div className="space-y-5 border-l-2 border-cyan-500/40 pl-6">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-cyan-300">
            <Award className="h-4 w-4" />
            <span>Honors &amp; Certifications</span>
          </div>

          <div className="glass-panel relative rounded-2xl border-purple-400/50 bg-gradient-to-br from-purple-950/60 to-cyan-950/30 p-5">
            <span className="absolute top-6 -left-[31px] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_14px_#38bdf8]" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-white">
                IIT Delhi — ImaGenAI Contest
              </h3>
              <span className="font-mono-tech rounded-full border border-purple-400/50 bg-purple-500/20 px-2.5 py-0.5 text-xs font-bold text-purple-200">
                Rank 6 / 900 Teams
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-200">
              Secured <strong className="text-white">6th Rank among 900 teams</strong> nationwide in IIT Delhi’s
              Prompt Engineering Contest.
            </p>
          </div>

          <div className="glass-panel relative rounded-2xl p-5">
            <span className="absolute top-6 -left-[31px] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_14px_#38bdf8]" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-white">
                Cipher Schools — DSA (STP’25 Hybrid)
              </h3>
              <span className="font-mono-tech text-xs font-semibold text-cyan-300">Jul ’25 – Aug ’25</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-300">
              Implemented arrays, linked lists, trees, graphs &amp; hash maps; solved{" "}
              <strong className="text-white">100+ DSA problems</strong> covering DP, recursion, and graph algorithms.
            </p>
          </div>

          <div className="glass-panel relative rounded-2xl p-5">
            <span className="absolute top-6 -left-[31px] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_14px_#38bdf8]" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-white">
                ML &amp; LLM Certifications
              </h3>
              <span className="font-mono-tech text-xs font-semibold text-cyan-300">2025 – 2026</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-300">
              Supervised Machine Learning (Coursera · Andrew Ng) • Introduction to Large Language Models (NPTEL) • Master Generative AI (Udemy)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
