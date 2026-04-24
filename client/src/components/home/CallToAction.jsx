import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CallToAction = () => {
  return (
    <div id="cta" className="py-20 sm:py-24 bg-white px-6">
      <div className="max-w-5xl mx-auto rounded-[2.5rem] bg-slate-900 overflow-hidden relative shadow-2xl shadow-indigo-900/20">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 size-96 bg-indigo-500/30 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 size-96 bg-violet-500/30 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 p-8 sm:p-12 md:p-20 flex flex-col items-center text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight max-w-2xl leading-tight">
            Ready to land the career you actually deserve?
          </h2>
          <p className="text-base sm:text-lg text-indigo-100 mb-8 sm:mb-10 max-w-xl">
            Build a prestigious, ATS-optimized resume in minutes. Stop blending in and start standing out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/app"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-500 hover:bg-indigo-400 text-white rounded-full font-semibold transition-all hover:scale-105"
            >
              Build My Resume Free
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
