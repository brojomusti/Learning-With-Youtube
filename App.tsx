
import React, { useState } from 'react';
import Header from './components/Header';
import VideoSection from './components/VideoSection';
import AnalysisSection from './components/AnalysisSection';
import QuizSection from './components/QuizSection';
import { generateEducationalReport } from './services/geminiService';
import { EducationalReport, ProcessingState } from './types';

function App() {
  const [url, setUrl] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [report, setReport] = useState<EducationalReport | null>(null);
  const [sources, setSources] = useState<{ title: string; uri: string }[]>([]);
  const [status, setStatus] = useState<ProcessingState>(ProcessingState.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('Initializing analyst...');

  const messages = [
    "Contacting transcription services...",
    "Analyzing video frames for key concepts...",
    "Synthesizing educational insights...",
    "Crafting knowledge assessment quiz...",
    "Almost there! Refining the report..."
  ];

  const extractVideoId = (input: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = input.match(regExp);
    return (match && match[2].length === 11) ? match[2] : input;
  };

  const handleProcess = async () => {
    const id = extractVideoId(url);
    if (!id || id.length !== 11) {
      setError("Please enter a valid YouTube Video ID or URL.");
      return;
    }

    setVideoId(id);
    setStatus(ProcessingState.LOADING);
    setError(null);
    setReport(null);
    setSources([]);

    let messageIdx = 0;
    const interval = setInterval(() => {
      setLoadingMessage(messages[messageIdx]);
      messageIdx = (messageIdx + 1) % messages.length;
    }, 3000);

    try {
      const { report: data, groundingSources } = await generateEducationalReport(id);
      setReport(data);
      setSources(groundingSources || []);
      setStatus(ProcessingState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during analysis.");
      setStatus(ProcessingState.ERROR);
    } finally {
      clearInterval(interval);
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 selection:bg-teal-100 selection:text-teal-900">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6">
        {/* Input Card */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 mb-12 transform transition-all">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Start Your Learning Journey</h2>
            <p className="text-slate-500 text-sm">Convert any educational YouTube video into a structured study guide with AI.</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 items-stretch">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleProcess()}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all text-slate-800 font-medium bg-slate-50/50"
              />
            </div>
            <button
              onClick={handleProcess}
              disabled={status === ProcessingState.LOADING || !url}
              className="px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-slate-900/20 active:scale-[0.98] whitespace-nowrap"
            >
              Generate Report
            </button>
          </div>
          {error && (
            <div className="mt-6 p-4 bg-rose-50 text-rose-700 rounded-2xl text-sm font-medium border border-rose-100 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}
        </div>

        {/* Dynamic Loading State */}
        {status === ProcessingState.LOADING && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="relative mb-8">
              <div className="w-20 h-20 border-[6px] border-slate-100 rounded-full"></div>
              <div className="absolute top-0 left-0 w-20 h-20 border-[6px] border-teal-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <div className="animate-pulse space-y-2">
              <p className="text-2xl font-bold text-slate-900">{loadingMessage}</p>
              <p className="text-slate-500 font-medium">This may take a minute for deep analysis.</p>
            </div>
          </div>
        )}

        {/* Result Area */}
        {status === ProcessingState.SUCCESS && report && videoId && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
            <VideoSection videoId={videoId} />
            <AnalysisSection report={report} sources={sources} />
            <QuizSection quiz={report.quiz} />
          </div>
        )}

        {/* Empty State */}
        {status === ProcessingState.IDLE && (
          <div className="relative py-20 px-10 text-center overflow-hidden">
            <div className="relative z-10 max-w-lg mx-auto">
              <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Unlock Video Knowledge</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                Our AI analyst watches the video, extracts the core educational principles, 
                and prepares a personalized study guide and interactive quiz just for you.
              </p>
            </div>
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
          </div>
        )}
      </main>
      
      <footer className="mt-20 py-12 text-center bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <div className="w-4 h-1 bg-teal-400 rounded-full"></div>
            </div>
            <span className="font-bold text-slate-900">EduVid AI</span>
          </div>
          <p className="text-slate-400 text-sm font-medium">
            Professional Education Analysis &bull; Gemini 3 Integration
          </p>
          <div className="text-xs text-slate-300">
            &copy; {new Date().getFullYear()} Global Learning Systems
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
