import React from "react";
import { FiDownload, FiExternalLink, FiFileText, FiSmartphone } from "react-icons/fi";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import FadeContent from "../animations/FadeContent";

export const ResumeSection = () => {
  const { fileUrl, fileName } = personalInfo.resume;

  return (
    <section id="resume" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Resume"
          description="Preview my resume below, open it in a new tab, or download a PDF copy."
        />

        <FadeContent>
          <SpotlightCard>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-cyan">
                  <FiFileText className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-ide-text">
                    {personalInfo.name} — Resume
                  </h3>
                  <p className="text-sm text-ide-subtle">
                    B.Tech Computer Science Engineering • KIIT
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={fileUrl}
                  download={fileName}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-ide-violet px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ide-violet/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                >
                  <FiDownload className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>

                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-5 py-2.5 text-sm font-semibold text-ide-text transition-colors hover:border-ide-cyan/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                >
                  <FiExternalLink className="h-4 w-4" />
                  <span>Open in New Tab</span>
                </a>
              </div>
            </div>

            {/* Desktop / Tablet Embedded PDF Viewer */}
            <div className="hidden sm:block overflow-hidden rounded-xl border border-ide-border bg-ide-bg">
              <iframe
                src={`${fileUrl}#view=FitH`}
                title="Rashika Shah Resume PDF"
                className="h-[620px] w-full"
              />
            </div>

            {/* Mobile-friendly Fallback */}
            <div className="sm:hidden flex flex-col items-center rounded-xl border border-ide-border bg-ide-bg/80 p-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ide-border bg-ide-surface text-ide-cyan">
                <FiSmartphone className="h-6 w-6" />
              </span>
              <h4 className="mt-4 text-base font-bold text-ide-text">
                View Resume on Mobile
              </h4>
              <p className="mt-1.5 text-sm text-ide-muted">
                Mobile browsers work best when opening or downloading the PDF directly.
              </p>
              <div className="mt-5 flex w-full flex-col gap-3">
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-ide-violet px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <FiExternalLink className="h-4 w-4" />
                  <span>Open in New Tab</span>
                </a>
                <a
                  href={fileUrl}
                  download={fileName}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-ide-border bg-ide-surface px-4 py-2.5 text-sm font-semibold text-ide-cyan"
                >
                  <FiDownload className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </FadeContent>
      </div>
    </section>
  );
};

export default ResumeSection;
