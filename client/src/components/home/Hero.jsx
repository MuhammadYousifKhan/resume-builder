import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { Leaf } from "lucide-react";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isTemplates = location.pathname === "/templates";

  const desktopNavClass = (active) =>
    active
      ? "text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full"
      : "hover:text-indigo-600 transition-colors";

  return (
    <>
      <div className="relative min-h-screen pb-20 overflow-hidden bg-slate-50">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dqs1u2uoy/image/upload/v1714465809/grid-pattern_qxg3r7.png')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="absolute top-0 -translate-y-12 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-[70] flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm font-medium bg-white/80 backdrop-blur-md border-b border-slate-200/70">
          <Link to="/" className="flex items-center gap-2">
            <div className="size-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/30">
              <Leaf strokeWidth={2.5} className="text-white size-4" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">CareerMint</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-slate-600">
            <Link to="/" className={desktopNavClass(isHome)}>Home</Link>
            <Link to="/templates" className={desktopNavClass(isTemplates)}>Templates</Link>
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-indigo-600 transition-colors">Testimonials</a>
            <a href="#cta" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>

          <div className="flex gap-3">
            <Link
              to="/app?state=login"
              className="hidden md:block px-5 py-2.5 rounded-full text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-medium"
              hidden={user}
            >
              Log in
            </Link>
            <Link
              to="/app?state=register"
              className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 shadow-md shadow-slate-900/20 transition-all rounded-full text-white font-medium"
              hidden={user}
            >
              Get Started
            </Link>
            <Link
              to="/app"
              className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/30 transition-all rounded-full text-white font-medium"
              hidden={!user}
            >
              Dashboard
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-slate-800 active:scale-95 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-all duration-300 ${
            menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
        >
          <div className={`flex flex-col items-center gap-8 transform transition-transform duration-500 delay-100 ${menuOpen ? "translate-y-0" : "translate-y-8"}`}>
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className={`font-medium ${
                isHome ? "text-indigo-300" : "text-white hover:text-indigo-300"
              }`}
            >
              Home
            </Link>
            <Link
              to="/templates"
              onClick={() => setMenuOpen(false)}
              className={`font-medium ${
                isTemplates ? "text-indigo-300" : "text-white hover:text-indigo-300"
              }`}
            >
              Templates
            </Link>
            <a href="#features" onClick={() => setMenuOpen(false)} className="text-white font-medium hover:text-indigo-300">Features</a>
            <a href="#testimonials" onClick={() => setMenuOpen(false)} className="text-white font-medium hover:text-indigo-300">Testimonials</a>
            <a href="#cta" onClick={() => setMenuOpen(false)} className="text-white font-medium hover:text-indigo-300">Contact</a>
            {user ? (
               <Link
                 to="/app"
                 onClick={() => setMenuOpen(false)}
                 className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-full font-medium"
               >
                 Dashboard
               </Link>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full px-6">
                <Link
                  to="/app?state=login"
                  onClick={() => setMenuOpen(false)}
                  className="px-6 py-2 bg-white/10 text-white rounded-full font-medium text-center"
                >
                  Log in
                </Link>
                <Link
                  to="/app?state=register"
                  onClick={() => setMenuOpen(false)}
                  className="px-6 py-2 bg-white text-indigo-600 rounded-full font-medium text-center"
                >
                  Get Started
                </Link>
              </div>
            )}
            <button
              onClick={() => setMenuOpen(false)}
              className="mt-8 active:scale-95 size-12 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors text-white rounded-full"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
        </div>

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
