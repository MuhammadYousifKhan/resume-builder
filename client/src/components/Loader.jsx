import React from 'react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full bg-slate-50/50 backdrop-blur-sm">
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 size-16 border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute inset-0 size-16 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute size-6 bg-indigo-600/10 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default Loader;
