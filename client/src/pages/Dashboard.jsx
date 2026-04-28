import {
  FilePenLineIcon,
  LoaderCircleIcon,
  FolderOpen,
  ChevronDown,
  PencilIcon,
  PlusIcon,
  Sparkles,
  TrashIcon,
  UploadCloud,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../configs/api.js";
import toast from "react-hot-toast";
import pdfToText from "react-pdftotext";
import ResumePreview from "../components/ResumePreview";
import { updateUser } from "../app/features/authSlice";
import {
  fieldCatalog,
  getRecommendedTemplates,
  normalizeField,
} from "../utils/templateCatalog";

const Dashboard = () => {
  const [allResumes, setAllResumes] = useState([]);
  const [showCreteResume, setShowCreteResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const colors = ["#9333ea", "#d97706", "#dc2626", "#0284c7", "#16a34a"];
  const resumeCount = allResumes.length;
  const recentResume = allResumes[0];
  const displayName = user?.name || "there";
  const currentField = normalizeField(user?.careerProfile?.field);
  const currentFieldConfig = fieldCatalog[currentField];
  const recommendedTemplates = getRecommendedTemplates(currentField).slice(0, 4);
  const previewData = {
    personal_info: {
      full_name: user?.name || "Your Name",
      profession: currentFieldConfig.label,
    },
    professional_summary: "",
    experience: [],
    education: [],
    skill: [],
    project: [],
  };
  const [profileDraft, setProfileDraft] = useState({
    field: currentField,
    subfield: user?.careerProfile?.subfield || "",
    experienceLevel: user?.careerProfile?.experienceLevel || "entry",
    targetRole: user?.careerProfile?.targetRole || "",
    preferredTone: user?.careerProfile?.preferredTone || currentFieldConfig.tone,
    preferredSections:
      user?.careerProfile?.preferredSections || currentFieldConfig.defaultSections,
  });

  const loadAllResumes = async () => {
    try {
      const { data } = await api.get("/api/users/resumes", {
        headers: { Authorization: token },
      });
      setAllResumes(data.resumes);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const saveProfile = async () => {
    try {
      setSavingProfile(true);
      const { data } = await api.put(
        "/api/users/profile",
        { careerProfile: profileDraft },
        { headers: { Authorization: token } }
      );

      dispatch(updateUser(data.user));
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const createResume = async (e) => {
    try {
      e.preventDefault();
      const { data } = await api.post(
        "/api/resumes/create",
        { title },
        { headers: { Authorization: token } }
      );
      setAllResumes([...allResumes, data.resume]);
      setTitle("");
      setShowCreteResume(false);
      navigate(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const uploadResume = async (e) => {
    e.preventDefault();
    if (!resume) {
      toast.error("Please select a PDF file first.");
      return;
    }

    const loadingToast = toast.loading("Processing your resume...");
    setIsLoading(true);

    try {
      console.log("Starting PDF text extraction...");
      const resumeText = await pdfToText(resume);

      if (!resumeText || !resumeText.trim()) {
        toast.error("Could not extract text. Try a different PDF.", { id: loadingToast });
        setIsLoading(false);
        return;
      }

      console.log("Text extracted, sending to AI for parsing...");
      toast.loading("AI is parsing your experience...", { id: loadingToast });

      const { data } = await api.post(
        "/api/ai/upload-resume",
        { title, resumeText },
        { headers: { Authorization: token } }
      );

      console.log("AI parsing successful:", data);
      toast.success("Resume imported successfully!", { id: loadingToast });
      
      setTitle("");
      setResume(null);
      setShowUploadResume(false);
      navigate(`/app/builder/${data.resumeId}`);
    } catch (error) {
      console.error("Upload error details:", error);
      const message =
        error?.response?.data?.message ||
        "Upload failed. The PDF might be too complex or the AI is busy. Please try again.";
      toast.error(message, { id: loadingToast });
    } finally {
      setIsLoading(false);
    }
  };

  const editTitle = async (e) => {
    try {
      e.preventDefault();

      if (confirm) {
        const { data } = await api.put(
          "/api/resumes/update",
          { resumeId: editResumeId, resumeData: { title } },
          {
            headers: { Authorization: token },
          }
        );
        setAllResumes(
          allResumes.map((resume) =>
            resume._id === editResumeId ? { ...resume, title } : resume
          )
        );
        loadAllResumes();
        setTitle("");
        setEditResumeId("");
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const deleteResume = async (resumeId) => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this resume"
      );

      if (confirm) {
        const { data } = await api.delete(`/api/resumes/delete/${resumeId}`, {
          headers: { Authorization: token },
        });
        setAllResumes(allResumes.filter((resume) => resume._id !== resumeId));
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    loadAllResumes();
  }, []);

  useEffect(() => {
    if (!user) return;

    const field = normalizeField(user?.careerProfile?.field);
    const config = fieldCatalog[field];

    setProfileDraft({
      field,
      subfield: user?.careerProfile?.subfield || "",
      experienceLevel: user?.careerProfile?.experienceLevel || "entry",
      targetRole: user?.careerProfile?.targetRole || "",
      preferredTone: user?.careerProfile?.preferredTone || config.tone,
      preferredSections:
        user?.careerProfile?.preferredSections || config.defaultSections,
    });
  }, [user]);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-violet-50 pointer-events-none"></div>
          <div className="absolute -right-16 -top-20 size-64 rounded-full bg-indigo-200/40 blur-3xl pointer-events-none"></div>
          <div className="absolute -left-12 bottom-0 size-56 rounded-full bg-violet-200/40 blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid gap-8 xl:grid-cols-[1.2fr_0.8fr] p-6 sm:p-8 lg:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
                <Sparkles className="size-4" />
                Resume workspace
              </div>

              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
                Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">{displayName}</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
                Create new resumes, upload an existing PDF, or jump back into a saved draft. Your workspace is laid out to keep the most important actions close at hand.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <p className="text-sm text-slate-500">Total resumes</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">{resumeCount}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <p className="text-sm text-slate-500">Quick start</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">2</p>
                  <p className="text-sm text-slate-500 mt-1">Create or upload</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <p className="text-sm text-slate-500">Latest update</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {recentResume ? new Date(recentResume.updatedAt).toLocaleDateString() : "—"}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-[1.75rem] border border-slate-200 bg-white/85 p-4 sm:p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Personalize templates</p>
                    <h2 className="text-xl font-bold text-slate-900">Your field profile</h2>
                  </div>
                  <div className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
                    {currentFieldConfig.label}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                    Field
                    <div className="relative">
                      <select
                        value={profileDraft.field}
                        onChange={(e) =>
                          setProfileDraft((prev) => ({
                            ...prev,
                            field: e.target.value,
                          }))
                        }
                        className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 outline-none transition focus:border-indigo-500 focus:bg-white"
                      >
                        {Object.entries(fieldCatalog).map(([key, value]) => (
                          <option key={key} value={key}>
                            {value.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                    </div>
                  </label>

                  <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                    Target role
                    <input
                      value={profileDraft.targetRole}
                      onChange={(e) =>
                        setProfileDraft((prev) => ({
                          ...prev,
                          targetRole: e.target.value,
                        }))
                      }
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white"
                      placeholder="e.g. Frontend Developer"
                    />
                  </label>

                  <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                    Experience level
                    <select
                      value={profileDraft.experienceLevel}
                      onChange={(e) =>
                        setProfileDraft((prev) => ({
                          ...prev,
                          experienceLevel: e.target.value,
                        }))
                      }
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white"
                    >
                      <option value="student">Student</option>
                      <option value="entry">Entry</option>
                      <option value="mid">Mid</option>
                      <option value="senior">Senior</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                    Preferred tone
                    <select
                      value={profileDraft.preferredTone}
                      onChange={(e) =>
                        setProfileDraft((prev) => ({
                          ...prev,
                          preferredTone: e.target.value,
                        }))
                      }
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white"
                    >
                      <option value="modern">Modern</option>
                      <option value="corporate">Corporate</option>
                      <option value="creative">Creative</option>
                      <option value="clean">Clean</option>
                      <option value="professional">Professional</option>
                    </select>
                  </label>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {profileDraft.preferredSections.map((section) => (
                    <span
                      key={section}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {section}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={saveProfile}
                    disabled={savingProfile}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {savingProfile ? "Saving..." : "Save profile"}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 content-start">
              <button
                onClick={() => setShowCreteResume(true)}
                className="group relative min-h-44 overflow-hidden rounded-[1.75rem] border border-indigo-100 bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-left text-white shadow-xl shadow-indigo-200/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_45%)]"></div>
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <PlusIcon className="size-12 rounded-2xl bg-white/15 p-2.5" />
                  <div>
                    <p className="text-sm/6 text-white/80">Start from scratch</p>
                    <h2 className="mt-1 text-2xl font-bold">Create Resume</h2>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setShowUploadResume(true)}
                className="group relative min-h-44 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 text-left text-slate-700 shadow-lg shadow-slate-200/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-200/40"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-slate-50"></div>
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <UploadCloudIcon className="size-12 rounded-2xl bg-violet-100 p-2.5 text-violet-600" />
                  <div>
                    <p className="text-sm/6 text-slate-500">Bring an existing file</p>
                    <h2 className="mt-1 text-2xl font-bold text-slate-900">Upload Resume</h2>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <p className="text-sm font-semibold text-slate-500">Recommended for you</p>
              <h2 className="text-xl font-bold text-slate-900">Templates for {currentFieldConfig.label}</h2>
            </div>
            <button
              onClick={() => navigate("/templates")}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-indigo-200 hover:text-indigo-700 w-full sm:w-auto"
            >
              View all templates
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-5">
            {recommendedTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => navigate("/templates")}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 aspect-[1/1.3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 relative">
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <ResumePreview
                      data={previewData}
                      template={template.id}
                      accentColor={template.accentColor}
                      thumbnail
                    />
                  </div>
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Recommended
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{template.name}</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">{template.preview}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 text-slate-600">
          <FolderOpen className="size-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">Your resumes</h2>
          <span className="rounded-full bg-slate-200 px-3 py-1 text-sm font-medium text-slate-600">{resumeCount}</span>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-5">
          {allResumes.map((resume, index) => {
            const baseColor = colors[index % colors.length];

            return (
              <button
                key={index}
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                className="relative w-full min-h-52 flex flex-col items-center justify-center rounded-[1.5rem] gap-3 border group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden bg-white"
                style={{
                  background: `linear-gradient(135deg, ${baseColor}10, ${baseColor}40) `,
                  borderColor: baseColor + "40",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-white/20 pointer-events-none"></div>
                <FilePenLineIcon
                  className="relative z-10 size-12 group-hover:scale-105 transition-all px-2 text-center"
                  style={{ color: baseColor }}
                />
                <p
                  className="relative z-10 text-base font-semibold group-hover:scale-105 transition-all px-3 text-center"
                  style={{ color: baseColor }}
                >
                  {resume.title}
                </p>

                <p
                  className="relative z-10 mt-auto pb-4 text-[11px] text-slate-500 group-hover:text-slate-600 transition-all duration-300 px-3 text-center"
                  style={{
                    color: baseColor + "90",
                  }}
                >
                  Updated on {new Date(resume.updatedAt).toLocaleDateString()}
                </p>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-2 right-2 z-20 group-hover:flex items-center hidden"
                >
                  <TrashIcon
                    onClick={() => deleteResume(resume._id)}
                    className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors"
                  />
                  <PencilIcon
                    onClick={() => {
                      setEditResumeId(resume._id);
                      setTitle(resume.title);
                    }}
                    className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {allResumes.length === 0 && !showCreteResume && !showUploadResume && (
          <div className="mt-8 rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-lg font-semibold text-slate-900">No resumes yet</p>
            <p className="mt-2 text-slate-600">
              Create your first resume or upload an existing PDF to get started.
            </p>
          </div>
        )}

        {showCreteResume && createPortal(
          <form
            onSubmit={createResume}
            onClick={() => setShowCreteResume(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white/95 backdrop-blur-xl border shadow-xl shadow-indigo-100/50 border-white/50 rounded-2xl w-full max-w-sm p-6 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-xl font-bold mb-4 text-slate-900">Create a Resume</h2>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter resume title"
                className="w-full py-3 mb-4 px-4 focus:border-indigo-500 ring-indigo-500 rounded-xl bg-slate-50 border-slate-200 focus:ring-2 outline-none transition-all"
                required
              />

              <button className="w-full py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 rounded-xl py-2.5 font-medium hover:opacity-90 active:scale-[0.98] transition-colors">
                Create Resume
              </button>
              <XIcon
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
                onClick={() => {
                  setShowCreteResume(false);
                  setIsLoading(false);
                  setTitle("");
                }}
              />
            </div>
          </form>,
          document.body
        )}

        {showUploadResume && createPortal(
          <form
            onSubmit={uploadResume}
            onClick={() => setShowUploadResume(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white/95 backdrop-blur-xl border shadow-xl shadow-indigo-100/50 border-white/50 rounded-2xl w-full max-w-sm p-6 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-xl font-bold mb-4 text-slate-900">Upload Resume</h2>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter resume title"
                className="w-full py-3 mb-4 px-4 focus:border-indigo-500 ring-indigo-500 rounded-xl bg-slate-50 border-slate-200 focus:ring-2 outline-none transition-all"
                required
              />

              <div>
                <label
                  htmlFor="resume-input"
                  className="block text-sm text-slate-700"
                >
                  Select resume file
                  <div
                    className="flex flex-col items-center justify-center gap-2 border group text-slate-400 border-slate-400 border-dashed rounded-xl p-4 py-10 my-4 hover:border-indigo-500 hover:text-indigo-700 cursor-pointer transition-colors
                  "
                  >
                    {resume ? (
                      <p className="text-indigo-700 font-medium">{resume.name}</p>
                    ) : (
                      <>
                        <UploadCloud className="size-14 stroke-1" />
                        <p>Upload Resume</p>
                      </>
                    )}
                  </div>
                </label>

                <input
                  type="file"
                  id="resume-input"
                  accept=".pdf"
                  hidden
                  onChange={(e) => setResume(e.target.files[0])}
                />
              </div>

              <button
                disabled={isLoading}
                className="w-full py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 rounded-xl py-2.5 font-medium hover:opacity-90 active:scale-[0.98] transition-colors flex items-center justify-center gap-2"
              >
                {isLoading && (
                  <LoaderCircleIcon className="animate-spin size-4 text-white" />
                )}
                {isLoading ? "Uploading..." : "Upload Resume"}
              </button>
              <XIcon
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
                onClick={() => {
                  setShowUploadResume(false);
                  setIsLoading(false);
                  setTitle("");
                }}
              />
            </div>
          </form>,
          document.body
        )}

        {editResumeId && createPortal(
          <form
            onSubmit={editTitle}
            onClick={() => setEditResumeId("")}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white/95 backdrop-blur-xl border shadow-xl shadow-indigo-100/50 border-white/50 rounded-2xl w-full max-w-sm p-6 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-xl font-bold mb-4 text-slate-900">Edit Resume Title</h2>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter resume title"
                className="w-full py-3 mb-4 px-4 focus:border-indigo-500 ring-indigo-500 rounded-xl bg-slate-50 border-slate-200 focus:ring-2 outline-none transition-all"
                required
              />

              <button className="w-full py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 rounded-xl py-2.5 font-medium hover:opacity-90 active:scale-[0.98] transition-colors">
                Update
              </button>
              <XIcon
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
                onClick={() => {
                  setEditResumeId("");
                  setTitle("");
                }}
              />
            </div>
          </form>,
          document.body
        )}
      </div>
    </div>
  );
};

export default Dashboard;
