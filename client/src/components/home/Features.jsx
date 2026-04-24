import Title from "./Title";
import { Sparkles, ShieldCheck, PieChart, Zap } from "lucide-react";

const Features = () => {
  return (
    <div id="features" className="py-24 bg-white relative scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6">
            <Sparkles size={16} />
            <span>Premium Experience</span>
          </div>
          <Title
            title="Engineered for Success"
            description="Our sophisticated tools guide you to create documents that recruiters love, with smart content generation and flawless formatting."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mt-12">
          {/* Feature 1 */}
          <div className="group rounded-3xl bg-slate-50 border border-slate-100 p-8 hover:bg-white hover:shadow-xl hover:shadow-indigo-900/5 transition-all duration-300">
            <div className="size-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Zap size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">AI-Powered Content</h3>
            <p className="text-slate-600 leading-relaxed">
              Stuck on what to say? Our AI analyzes your role and generates compelling bullet points that highlight your impact.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group rounded-3xl bg-slate-50 border border-slate-100 p-8 hover:bg-white hover:shadow-xl hover:shadow-indigo-900/5 transition-all duration-300 lg:-translate-y-4">
            <div className="size-14 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <PieChart size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">ATS-Optimized</h3>
            <p className="text-slate-600 leading-relaxed">
              Every template is rigorously tested against major Applicant Tracking Systems to ensure your resume actually gets read.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group rounded-3xl bg-slate-50 border border-slate-100 p-8 hover:bg-white hover:shadow-xl hover:shadow-indigo-900/5 transition-all duration-300">
            <div className="size-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Bank-Grade Privacy</h3>
            <p className="text-slate-600 leading-relaxed">
              Your career data belongs to you. We employ end-to-end encryption and adhere to strict privacy standards globally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;

