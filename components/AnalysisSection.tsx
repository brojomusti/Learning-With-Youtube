
import React, { useState } from 'react';
import { EducationalReport } from '../types';

interface AnalysisSectionProps {
  report: EducationalReport;
  sources?: { title: string; uri: string }[];
}

const AnalysisSection: React.FC<AnalysisSectionProps> = ({ report, sources }) => {
  const [showTranscript, setShowTranscript] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(report.transcript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <section className="mb-12 space-y-8">
      {/* Main Analysis Card */}
      <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-sm transition-all">
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-wider mb-4 border border-teal-100">
            Educational Analysis
          </div>
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">
            {report.topic}
          </h2>
        </header>

        <div className="grid gap-12">
          {/* Segments */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              Curriculum Breakdown
            </h3>
            <div className="grid gap-6">
              {report.segments.map((segment, idx) => (
                <div key={idx} className="group p-5 rounded-2xl bg-slate-50 border border-slate-100 transition-colors hover:bg-white hover:border-teal-100 hover:shadow-sm">
                  <h4 className="text-md font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">{segment.title}</h4>
                  <p className="text-slate-600 leading-relaxed text-sm">{segment.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Points & Evaluation */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-800">Key Learning Points</h3>
              <ul className="space-y-3">
                {report.keyLearningPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-100 text-teal-700 text-[10px] font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm text-slate-700 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-800">Educational Relevance</h3>
              <div className="bg-slate-900 text-slate-200 p-6 rounded-2xl relative overflow-hidden h-full">
                <div className="relative z-10 text-sm leading-relaxed">
                  {report.relevanceEvaluation}
                </div>
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Grounding Sources */}
        {sources && sources.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Verified Sources</h3>
            <div className="flex flex-wrap gap-3">
              {sources.map((source, idx) => (
                <a 
                  key={idx} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-teal-50 text-slate-600 hover:text-teal-700 rounded-lg text-xs font-semibold transition-all border border-transparent hover:border-teal-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  {source.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Transcript Toggle */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all shadow-sm">
        <button 
          onClick={() => setShowTranscript(!showTranscript)}
          className="w-full px-8 py-4 flex items-center justify-between text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <span className="font-bold text-sm uppercase tracking-wider">Video Transcript / Detailed Summary</span>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-300 ${showTranscript ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {showTranscript && (
          <div className="p-8 bg-slate-50 border-t border-slate-200 animate-in slide-in-from-top-4 duration-300">
            <div className="prose prose-slate max-w-none text-slate-600 text-sm leading-relaxed whitespace-pre-wrap font-mono bg-white p-6 rounded-xl border border-slate-100 max-h-[500px] overflow-y-auto">
              {report.transcript}
            </div>
            <div className="mt-4 flex justify-end items-center gap-3">
              {copied && (
                <span className="text-xs font-bold text-emerald-600 animate-in fade-in duration-300">
                  Transcript copied!
                </span>
              )}
              <button 
                onClick={handleCopy}
                className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1.5 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-100 transition-all active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                Copy Transcript
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AnalysisSection;
