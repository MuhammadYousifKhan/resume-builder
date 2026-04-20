const Title = ({ title, description }) => {
  return (
    <div className="text-center mt-6">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default Title;
