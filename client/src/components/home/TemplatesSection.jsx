import { Link } from "react-router-dom";
import { LayoutGrid, Sparkles } from "lucide-react";
import Title from "./Title";
import ResumePreview from "../ResumePreview";
import { templateCatalog } from "../../utils/templateCatalog";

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

const templates = templateCatalog.slice(0, 4);

const TemplatesSection = () => {
  return (
    <section id="templates" className="py-24 bg-white scroll-mt-10 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent"></div>
      <div className="absolute -top-24 right-0 size-80 bg-indigo-100/60 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6">
            <Sparkles size={16} />
            <span>Resume Templates</span>
          </div>
          <Title
            title="Choose a design that matches your ambition"
            description="Scroll into a curated set of polished templates, then jump to the full collection when you want to explore more options."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group rounded-[2rem] border border-slate-200 bg-slate-50/80 shadow-lg shadow-slate-200/40 overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-900/10 transition-all duration-300"
            >
              <div className="relative aspect-[1/1.35] bg-slate-100 border-b border-slate-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/70 pointer-events-none z-10"></div>
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <ResumePreview data={dummyData} template={template.id} accentColor={template.accentColor} thumbnail />
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="size-3 rounded-full ring-4 ring-white shadow-sm"
                    style={{ backgroundColor: template.accentColor }}
                  ></div>
                  <h3 className="text-xl font-bold text-slate-900">{template.name}</h3>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm mb-6">
                  {template.preview}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/templates"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:bg-indigo-700 hover:-translate-y-0.5"
          >
            View All Templates
            <LayoutGrid size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TemplatesSection;