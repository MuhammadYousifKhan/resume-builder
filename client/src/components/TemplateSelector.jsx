import { Check, Layout } from "lucide-react";
import { useState } from "react";
import ResumePreview from "./ResumePreview";
import { getRecommendedTemplates, normalizeField } from "../utils/templateCatalog";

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

const TemplateSelector = ({ selectedTemplate, onChange, selectedField }) => {
  const [isOpen, setIsOpen] = useState(false);
  const activeField = normalizeField(selectedField);
  const templates = getRecommendedTemplates(activeField);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm bg-white rounded-xl border border-slate-200 text-slate-700 shadow-sm hover:shadow-md hover:border-slate-300 font-medium px-4 py-2"
      >
        <Layout size={14} /> <span className="max-sm:hidden">Template</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-[calc(100vw-2rem)] sm:w-[600px] lg:w-[800px] p-3 sm:p-4 mt-2 z-20 bg-white/95 backdrop-blur-xl rounded-2xl border border-slate-200 shadow-2xl flex flex-row overflow-x-auto snap-x gap-3 sm:gap-4 custom-scrollbar">
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => {
                onChange(template.id);
                setIsOpen(false);
              }}
              className={`group relative p-4 border rounded-2xl cursor-pointer transition-all min-w-[240px] sm:min-w-[320px] shrink-0 snap-start ${
                selectedTemplate === template.id
                  ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200 shadow-md"
                  : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50 hover:shadow-sm"
              } `}
            >
              {selectedTemplate === template.id && (
                <div className="absolute top-2 right-2 z-10">
                  <div className="size-5 bg-indigo-600 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </div>
              )}

              <div className="space-y-1 h-full flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium text-slate-800">{template.name}</h4>
                </div>
                <div className="text-xs text-slate-500 italic mb-3 flex-grow">
                  {template.preview}
                </div>
                <div className="w-full aspect-[1/1.414] overflow-hidden relative border border-slate-200 rounded-xl shadow-sm mt-3 bg-white group-hover:border-indigo-300 transition-all">
                  <div className="origin-top-left w-[400%] scale-[0.25] pointer-events-none p-6">
                    <ResumePreview
                      data={dummyData}
                      template={template.id}
                      accentColor={template.accentColor}
                      thumbnail
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateSelector;
