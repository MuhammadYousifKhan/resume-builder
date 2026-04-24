import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import ResumePreview from "../components/ResumePreview";
import Footer from "../components/home/Footer";
import {
  fieldCatalog,
  getRecommendedTemplates,
  normalizeField,
  templateCatalog,
} from "../utils/templateCatalog";

const dummyData = {
  personal_info: {
    first_name: "John",
    last_name: "Doe",
    email: "john@example.com",
    phone: "+1 234 567 890",
    job_title: "Software Engineer",
    address: "New York, USA",
  },
  professional_summary:
    "Passionate software engineer with 5+ years of experience integrating responsive UIs with robust backends.",
  experience: [
    {
      title: "Senior Developer",
      company: "Tech Corp",
      startDate: "Jan 2020",
      endDate: "Present",
      description: "Led backend development.",
    },
  ],
  education: [
    {
      degree: "B.S. Computer Science",
      school: "University of Tech",
      startDate: "2015",
      endDate: "2019",
    },
  ],
  skill: ["React", "Node.js", "MongoDB"],
  project: [],
};

const Templates = () => {
  const { user } = useSelector((state) => state.auth);
  const activeField = normalizeField(user?.careerProfile?.field);
  const activeFieldConfig = fieldCatalog[activeField];
  const recommendedTemplates = getRecommendedTemplates(activeField).slice(0, 4);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans">
      <Navbar />
      <div className="relative w-full bg-indigo-900 py-20 sm:py-24 pb-28 sm:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://res.cloudinary.com/dqs1u2uoy/image/upload/v1714465809/grid-pattern_qxg3r7.png')] bg-center"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[800px] h-[280px] sm:h-[400px] bg-indigo-500/40 blur-[120px] rounded-full pointer-events-none z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-5 sm:mb-6">
            Professionally Designed <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-violet-300">
              Resume Templates
            </span>
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">
            Choose from our collection of ATS-friendly, modern templates to stand out from the crowd and land your dream job.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16 relative z-20 pb-24 flex-grow">
        <div className="mb-8 flex gap-3 overflow-x-auto pb-1">
          {Object.entries(fieldCatalog).map(([key, config]) => (
            <span
              key={key}
              className={`rounded-full px-4 py-2 text-sm font-semibold border whitespace-nowrap ${
                key === activeField
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-600 border-slate-200"
              }`}
            >
              {config.label}
            </span>
          ))}
        </div>

        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-5">
            <div>
              <p className="text-sm font-semibold text-indigo-600 uppercase tracking-[0.2em]">
                Recommended for {activeFieldConfig.label}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Templates that fit this profile
              </h2>
            </div>
            <p className="hidden md:block text-sm text-slate-500 max-w-xl text-right">
              These templates are sorted to match the field, tone, and resume structure that works best for this audience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-7 items-stretch">
            {recommendedTemplates.map((tpl) => (
              <TemplateCard key={tpl.id} tpl={tpl} />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
                All templates
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Browse the full library
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 xl:gap-7 items-stretch">
            {templateCatalog.map((tpl) => (
              <TemplateCard key={tpl.id} tpl={tpl} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const TemplateCard = ({ tpl }) => {
  return (
    <div className="bg-white rounded-[1.75rem] overflow-hidden shadow-xl shadow-indigo-100/50 border border-slate-200/60 hover:shadow-2xl hover:shadow-indigo-200/50 hover:-translate-y-1 transition-all duration-300 flex flex-col group h-full">
      <div className="relative bg-slate-100 border-b border-slate-200/60 aspect-[1/1.24] overflow-hidden group-hover:bg-indigo-50/50 transition-colors cursor-crosshair">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <ResumePreview
            data={dummyData}
            template={tpl.id}
            accentColor={tpl.accentColor}
            thumbnail
          />
        </div>

        <div className="absolute inset-0 bg-indigo-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <Link
            to="/app"
            className="bg-white text-indigo-900 font-bold px-5 sm:px-6 py-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-sm sm:text-base"
          >
            Use Template
          </Link>
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-center gap-3 mb-2.5">
          <div
            className="w-3.5 h-3.5 rounded-full shadow-sm border border-black/10"
            style={{ backgroundColor: tpl.accentColor }}
          ></div>
          <h3 className="text-lg font-bold text-slate-800">{tpl.name}</h3>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
          {tpl.preview}
        </p>

        <Link
          to="/app"
          className="mt-auto block w-full text-center px-4 py-2.5 bg-slate-50 hover:bg-indigo-50 text-indigo-600 font-semibold rounded-xl transition-colors border border-slate-200 hover:border-indigo-200"
        >
          Start Building
        </Link>
      </div>
    </div>
  );
};

export default Templates;
