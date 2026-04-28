import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  DownloadIcon,
  EyeIcon,
  EyeOff,
  FileText,
  FolderIcon,
  GraduationCap,
  Share2Icon,
  Sparkles,
  User,
  Award,
} from "lucide-react";
import PersonalInfoForm from "../components/PersonalInfoForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import ColorPicker from "../components/ColorPicker";
import ProfessionalSummaryForm from "../components/ProfessionalSummaryForm";
import ExperienceForm from "../components/ExperienceForm";
import EducationForm from "../components/EducationForm";
import ProjectForm from "../components/ProjectForm";
import SkillsForm from "../components/SkillsForm";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";
import CertificationForm from "../components/CertificationForm";

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const { token, user } = useSelector((state) => state.auth);

  const [resumeData, setResumeData] = useState({
    _id: "",
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skill: [],
    template: "classic",
    accent_color: "#3b82f6",
    public: false,
  });
  const [activeSectionIndex, setactiveSectionIndex] = useState(0);
  const [removeBackground, setRemoveBackground] = useState(false);

  const sections = [
    { id: "personal", name: "personal Info", icon: User },
    { id: "summary", name: "Summary", icon: FileText },
    { id: "experience", name: "Experience", icon: Briefcase },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "projects", name: "Projects", icon: FolderIcon },
    { id: "skills", name: "Skills", icon: Sparkles },
    { id: "certification", name: "Certification", icon: Award },
  ];

  const activeSection = sections[activeSectionIndex];

  const loadExistingResume = async () => {
    try {
      const { data } = await api.get("/api/resumes/get/" + resumeId, {
        headers: { Authorization: token },
      });

      if (data.resume) {
        setResumeData(data.resume);
        document.title = data.resume.title;
      }
    } catch (error) {
      console.error("Error saving resume:", error);
    }
  };

  const changeResumeVisibility = async () => {
    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append(
        "resumeData",
        JSON.stringify({ public: !resumeData.public })
      );

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });

      setResumeData({ ...resumeData, public: !resumeData.public });

      toast.success(data.message);
    } catch (error) {
      console.error("Error saving resume:", error);
    }
  };

  const handleShare = () => {
    const frontendUrl = window.location.href.split("/app/")[0];
    const resumeUrl = frontendUrl + "/view/" + resumeId;

    if (navigator.share) {
      navigator.share({ url: resumeUrl, text: "My Resume" });
    } else {
      alert("Share not supported on this borwser.");
    }
  };

  const downloadResume = () => {
    const downloadAsPdf = async () => {
      const resumeElement = document.getElementById("resume-preview");

      if (!resumeElement) {
        toast.error("Resume preview not found.");
        return;
      }

      const loadingToast = toast.loading("Preparing PDF download...");

      try {
        const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
          import("html2canvas"),
          import("jspdf"),
        ]);

        const canvas = await html2canvas(resumeElement, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          onclone: (clonedDoc) => {
            // Aggressive Fix for Tailwind v4:
            // html2canvas crashes while parsing stylesheets containing oklch/oklab.
            // We must sanitize the style tags themselves in the cloned document.
            const styleTags = clonedDoc.getElementsByTagName("style");
            for (let style of styleTags) {
              if (style.innerHTML.includes("oklch") || style.innerHTML.includes("oklab")) {
                // Regex to find and replace modern color functions with a safe fallback
                style.innerHTML = style.innerHTML.replace(/oklch\([^)]+\)/g, "#111827");
                style.innerHTML = style.innerHTML.replace(/oklab\([^)]+\)/g, "#111827");
              }
            }

            // Cleanup the container
            const el = clonedDoc.getElementById("resume-preview");
            if (el) {
              el.style.boxShadow = "none";
              el.style.border = "none";
              el.style.borderRadius = "0";
              el.style.width = "816px";
            }
          },
        });

        const imageData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imageWidth = pageWidth;
        const imageHeight = (canvas.height * imageWidth) / canvas.width;

        pdf.addImage(imageData, "PNG", 0, 0, imageWidth, imageHeight, undefined, "FAST");

        const safeTitle = (resumeData.title || "resume").trim().replace(/[\\/:*?"<>|]+/g, "-");
        pdf.save(`${safeTitle}.pdf`);
        toast.success("Downloaded successfully!", { id: loadingToast });
      } catch (error) {
        console.error("PDF generation error:", error);
        toast.error("Download failed. Opening high-quality Print view instead...", { id: loadingToast });
        // Fallback to high-quality print if html2canvas still fails
        setTimeout(() => window.print(), 1000);
      }
    };

    downloadAsPdf();
  };

  const saveResume = async () => {
    try {
      let updatedResumeData = structuredClone(resumeData);

      if (typeof resumeData.personal_info.image === "object") {
        delete updatedResumeData.personal_info.image;
      }

      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("resumeData", JSON.stringify(updatedResumeData));

      removeBackground && formData.append("removeBackground", "yes");
      typeof resumeData.personal_info.image === "object" &&
        formData.append("image", resumeData.personal_info.image);

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });

      setResumeData(data.resume);
      toast.success(data.message);
    } catch (error) {
      console.error("Error saving resume:", error);
    }
  };

  useEffect(() => {
    loadExistingResume();
  }, []);

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link
          to="/app"
          className="inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all"
        >
          <ArrowLeftIcon className="size-4" /> Back to Dashboard
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 pb-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Panel - Form */}
          <div className="relative lg:col-span-5 rounded-3xl">
            <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100/40 border border-slate-200/60 bg-white/80 backdrop-blur-xl p-4 sm:p-6 pt-1">
              {/* Progress bar using activeSectionIndex */}

              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl overflow-hidden">
                <hr className="absolute top-0 left-0 right-0 border-2 border-slate-100 m-0" />
                <hr
                  className="absolute top-0 left-0 h-1 bg-linear-to-br from-indigo-500 to-indigo-600 border-none transition-all duration-1000 m-0"
                  style={{
                    width: `${
                      (activeSectionIndex * 100) / (sections.length - 1)
                    }%`,
                  }}
                />
              </div>

              {/* Section Navigation */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6 border-b border-slate-200 py-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <TemplateSelector
                    selectedTemplate={resumeData.template}
                    onChange={(template) =>
                      setResumeData((prev) => ({ ...prev, template }))
                    }
                    selectedField={
                      resumeData.audienceProfile?.field ||
                      user?.careerProfile?.field
                    }
                  />
                  <ColorPicker
                    selectedColor={resumeData.accent_color}
                    onChange={(color) =>
                      setResumeData((prev) => ({
                        ...prev,
                        accent_color: color,
                      }))
                    }
                  />
                </div>

                <div className="flex items-center justify-end w-full sm:w-auto">
                  {activeSectionIndex !== 0 && (
                    <button
                      onClick={() =>
                        setactiveSectionIndex((prevIndex) =>
                          Math.max(prevIndex - 1, 0)
                        )
                      }
                      className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all border border-transparent hover:border-slate-200"
                      disabled={activeSectionIndex === 0}
                    >
                      <ChevronLeft className="size-4" /> Previous
                    </button>
                  )}
                  <button
                    onClick={() =>
                      setactiveSectionIndex((prevIndex) =>
                        Math.min(prevIndex + 1, sections.length - 1)
                      )
                    }
                    className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all border border-transparent hover:border-slate-200 ${
                      activeSectionIndex === sections.length - 1 && "opacity-50"
                    }`}
                    disabled={activeSectionIndex === sections.length - 1}
                  >
                    Next
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Form Content */}
              <div className="space-y-6">
                {activeSection.id === "personal" && (
                  <PersonalInfoForm
                    data={resumeData.personal_info}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        personal_info: data,
                      }))
                    }
                    removeBackground={removeBackground}
                    setRemoveBackground={setRemoveBackground}
                  />
                )}
                {activeSection.id === "summary" && (
                  <ProfessionalSummaryForm
                    data={resumeData.professional_summary}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        professional_summary: data,
                      }))
                    }
                    setResumeDate={setResumeData}
                  />
                )}
                {activeSection.id === "experience" && (
                  <ExperienceForm
                    data={resumeData.experience}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        experience: data,
                      }))
                    }
                  />
                )}
                {activeSection.id === "education" && (
                  <EducationForm
                    data={resumeData.education}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        education: data,
                      }))
                    }
                  />
                )}
                {activeSection.id === "projects" && (
                  <ProjectForm
                    data={resumeData.project}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        project: data,
                      }))
                    }
                  />
                )}
                {activeSection.id === "skills" && (
                  <SkillsForm
                    data={resumeData.skills}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        skills: data,
                      }))
                    }
                  />
                )}
                {activeSection.id === "certification" && (
                  <CertificationForm
                    data={resumeData.certification}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        certification: data,
                      }))
                    }
                  />
                )}
              </div>

              <button
                onClick={() => {
                  toast.promise(saveResume, { loading: "Saving..." });
                }}
                className="w-full sm:w-auto bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 rounded-xl px-8 py-3 mt-8 text-sm font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:col-span-7 max-lg:mt-6">
            <div className="relative w-full">
              <div className="absolute bottom-3 left-2 right-2 sm:left-0 sm:right-0 flex flex-wrap items-center justify-end gap-2">
                {resumeData.public && (
                  <button
                    onClick={handleShare}
                    className="flex items-center p-2 px-3 sm:px-4 gap-2 text-xs bg-white rounded-xl border border-slate-200 text-slate-700 shadow-sm hover:shadow-md hover:border-slate-300 font-medium hover:ring transition-colors"
                  >
                    <Share2Icon className="size-4" /> Share
                  </button>
                )}

                <button
                  onClick={changeResumeVisibility}
                  className="flex items-center p-2 px-3 sm:px-4 gap-2 text-xs bg-white rounded-xl border border-slate-200 text-slate-700 shadow-sm hover:shadow-md hover:border-slate-300 font-medium hover:ring transition-colors"
                >
                  {resumeData.public ? (
                    <EyeIcon className="size-4" />
                  ) : (
                    <EyeOff className="size-4" />
                  )}
                  {resumeData.public ? "Public" : "Private"}
                </button>

                <button
                  onClick={downloadResume}
                  className="flex items-center p-2 px-4 sm:px-6 gap-2 text-xs bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all border border-indigo-500/30"
                >
                  <DownloadIcon className="size-4" /> Download
                </button>
              </div>
            </div>

            <ResumePreview
              data={resumeData}
              template={resumeData.template}
              accentColor={resumeData.accent_color}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
