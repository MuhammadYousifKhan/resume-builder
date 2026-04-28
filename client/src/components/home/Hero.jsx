import { Link } from "react-router-dom";


const Hero = () => {
  return (
    <>
      <div className="relative min-h-screen pb-20 overflow-hidden bg-slate-50">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dqs1u2uoy/image/upload/v1714465809/grid-pattern_qxg3r7.png')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="absolute top-0 -translate-y-12 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Hero Section */}
        <div className="relative z-10 flex flex-col items-center justify-center pt-36 md:pt-40 pb-16 px-4 md:px-16 lg:px-24 xl:px-40">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-8 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600"></span>
            Discover the new standard of resumes
          </div>

          <h1 className="text-5xl md:text-7xl font-bold max-w-5xl text-center text-slate-900 tracking-tight leading-[1.1]">
            Build a prestigious resume that <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">opens doors.</span>
          </h1>

          <p className="max-w-2xl text-center text-lg md:text-xl text-slate-600 my-8 leading-relaxed">
            Create, edit, and export exceptional resumes with the power of intelligent AI. Designed for professionals who demand excellence.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <Link
              to="/app"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white shadow-xl shadow-slate-900/20 rounded-full font-medium transition-all hover:-translate-y-0.5"
            >
              Start Building Now
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <a
              href="#features"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-full font-medium transition-all hover:-translate-y-0.5"
            >
              Explore Features
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col items-center mt-20 pt-10 border-t border-slate-200/60 w-full max-w-3xl">
            <p className="text-sm text-slate-500 font-medium mb-6">TRUSTED BY PROFESSIONALS FROM TOP COMPANIES</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {["Microsoft", "Google", "Amazon", "Meta", "Netflix"].map((company) => (
                <span key={company} className="text-xl font-bold text-slate-800 tracking-tighter">{company}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

          * {
              font-family: 'Inter', sans-serif;
          }
      `}
      </style>
    </>
  );
};

export default Hero;
