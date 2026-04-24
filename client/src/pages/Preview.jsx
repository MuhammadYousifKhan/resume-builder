import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ResumePreview from "../components/ResumePreview";
import { ArrowLeft, Loader } from "lucide-react";
import api from "../configs/api";

const Preview = () => {
  const { resumeId } = useParams();

  const [resumeData, setResumeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadResume = async () => {
    try {
      const { data } = await api.get("/api/resumes/public/" + resumeId);

      setResumeData(data.resume);
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadResume();
  }, []);

  return resumeData ? (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white shadow-2xl shadow-indigo-100/50 rounded-3xl overflow-hidden border border-slate-200/60">
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColor={resumeData.accent_color}
          classes="bg-white"
        />
      </div>
    </div>
  ) : (
    <div>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          <p className="text-center text-3xl sm:text-6xl text-slate-400 font-medium px-4">
            Resume not found
          </p>
          <a
            href="/"
            className="mt-8 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-xl px-6 sm:px-8 py-3 shadow-lg shadow-indigo-200/50 hover:shadow-xl hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all font-medium flex items-center"
          >
            <ArrowLeft className="mr-2 size-4" /> got to home page
          </a>
        </div>
      )}
    </div>
  );
};

export default Preview;
