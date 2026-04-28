import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full py-16 px-6 sm:px-8 md:px-16 lg:px-24 xl:px-40 text-sm text-slate-500 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 md:gap-8">
        
        <div className="max-w-sm">
          <a href="/" className="flex items-center gap-2 mb-6">
            <div className="size-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/30">
              <Leaf strokeWidth={2.5} className="text-white size-4" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">CareerMint</span>
          </a>
          <p className="text-slate-500 leading-relaxed mb-6">
            Empowering professionals worldwide to build outstanding, ATS-optimized resumes that land the interviews they deserve.
          </p>
          <div className="flex items-center gap-4">
            {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
              <a key={social} href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">
                <span className="sr-only">{social}</span>
                <div className="size-8 rounded-full bg-slate-200/50 flex items-center justify-center hover:bg-indigo-50">
                  <div className="size-4 bg-slate-400 rounded-sm"></div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-16">
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Templates</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Examples</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Career Blog</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Interview Prep</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Careers <span className="ml-2 py-0.5 px-2 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">Hiring</span></a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p>&copy; {new Date().getFullYear()} CareerMint Inc. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-6">
          <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
