import React, { useEffect, useRef, useState } from "react";
import ModernTemplate from "../assets/templates/ModernTemplate";
import MinimalImageTemplate from "../assets/templates/MinimalImageTemplate";
import MinimalTemplate from "../assets/templates/MinimalTemplate";
import ClassicTemplate from "../assets/templates/ClassicTemplate";
import MinimalistTemplate from "../assets/templates/MinimalistTemplate";
import CreativeVisualTemplate from "../assets/templates/CreativeVisualTemplate";
import CorporateATSTemplate from "../assets/templates/CorporateATSTemplate";
import ModernProTemplate from "../assets/templates/ModernProTemplate";

const ResumePreview = (props) => {
  const { data, template, accentColor, classes = "", thumbnail = false } = props;
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!thumbnail || !containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        // 8.5 inches = 816 pixels at 96 DPI
        const newScale = entry.contentRect.width / 816;
        setScale(newScale);
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [thumbnail]);

  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />;
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />;
      case "minimal":
        return <MinimalTemplate data={data} accentColor={accentColor} />;
      case "minimalist":
        return <MinimalistTemplate data={data} accentColor={accentColor} />;
      case "creativeVisual":
        return <CreativeVisualTemplate data={data} accentColor={accentColor} />;
      case "corporateATSTemplate":
        return <CorporateATSTemplate data={data} accentColor={accentColor} />;
      case "modernProTemplate":
        return <ModernProTemplate data={data} accentColor={accentColor} />;
      default:
        return <ClassicTemplate data={data} accentColor={accentColor} />;
    }
  };

  return (
    <div
      ref={thumbnail ? containerRef : null}
      className={
        thumbnail
          ? "w-full h-full flex justify-center items-start bg-transparent overflow-hidden"
          : "w-full flex justify-center bg-slate-50/50 p-4 sm:p-6 lg:p-10"
      }
    >
      <div
        id={!thumbnail ? "resume-preview" : undefined}
        className={
          (thumbnail
            ? "shrink-0 bg-white overflow-hidden transition-all duration-300 origin-top print:shadow-none print:ring-0 print:border-none print:rounded-none print:m-0 print:p-0"
            : "w-full max-w-[8.5in] bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] ring-1 ring-slate-200/50 overflow-hidden transition-all duration-300 print:shadow-none print:ring-0 print:border-none print:rounded-none print:m-0 print:p-0") +
          " " +
          classes
        }
        style={
          thumbnail
            ? { width: "816px", minHeight: "1056px", transform: `scale(${scale})` }
            : {}
        }
      >
        {renderTemplate()}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
          @page {
            size: letter;
            margin: 0;
          }
          @media print {
            html,
            body {
              width: 8.5in;
              height: 11in;
              overflow: visible;
              background: white;
            }
            body * {
              visibility: hidden;
            }
            #resume-preview,
            #resume-preview * {
              visibility: visible;
            }
            #resume-preview {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              min-height: 100%;
              margin: 0;
              padding: 0;
            }
          }
        `}} />
    </div>
  );
};

export default ResumePreview;
