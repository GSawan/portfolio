import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export function ContactFooter() {
  return (
    <>
      <section id="contact" className="py-20">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Get in{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Open to AI / Machine Learning Engineering, Computer Vision, and Research Internships.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <a
            href="mailto:sawangajjela@gmail.com"
            className="glass-panel rounded-2xl p-6 transition hover:-translate-y-1"
          >
            <Mail className="mb-3 h-5 w-5 text-purple-300" />
            <h3 className="font-display text-base font-bold text-white">Email</h3>
            <p className="mt-1 text-sm text-slate-400">Direct inbox for AI/ML roles</p>
            <p className="mt-2 break-all text-sm font-semibold text-cyan-300">sawangajjela@gmail.com</p>
          </a>

          <a
            href="tel:+917013821693"
            className="glass-panel rounded-2xl p-6 transition hover:-translate-y-1"
          >
            <Phone className="mb-3 h-5 w-5 text-cyan-300" />
            <h3 className="font-display text-base font-bold text-white">Phone</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin className="h-3.5 w-3.5" /> Hyderabad, India
            </p>
            <p className="mt-2 text-sm font-semibold text-cyan-300">+91-7013821693</p>
          </a>

          <div className="glass-panel rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-white">Social Profiles</h3>
            <p className="mt-1 text-sm text-slate-400">Explore code &amp; research updates</p>
            <div className="mt-3 flex flex-col gap-1.5 text-sm font-semibold">
              <a
                href="https://github.com/GSawan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 transition hover:text-cyan-300"
              >
                github.com/GSawan →
              </a>
              <a
                href="https://linkedin.com/in/gajjelasawan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 transition hover:text-purple-300"
              >
                linkedin.com/in/gajjelasawan →
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-purple-500/20 py-8 text-center text-xs text-slate-400 sm:text-sm">
        Gajjela Sawan • AI &amp; Machine Learning Engineer • 3D Vision, NeRF &amp; Deep Learning
      </footer>
    </>
  );
}
