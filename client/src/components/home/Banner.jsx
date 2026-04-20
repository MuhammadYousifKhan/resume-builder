const Banner = () => {
  return (
    <div className="w-full py-3 font-medium text-sm text-indigo-100 text-center bg-indigo-900 border-b border-indigo-800/50">
      <p className="flex items-center justify-center gap-3">
        <span className="px-3 py-1 rounded-full text-xs font-bold text-indigo-900 bg-indigo-100 uppercase tracking-wide">
          New Feature
        </span>
        <span>Introducing AI Cover Letter Generation. <a href="#" className="underline underline-offset-4 decoration-indigo-400/50 hover:decoration-indigo-300 hover:text-white transition-all">Try it now &rarr;</a></span>
      </p>
    </div>
  );
};

export default Banner;
