
import React from 'react';

interface VideoSectionProps {
  videoId: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({ videoId }) => {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className="w-1 h-6 bg-teal-500 rounded-full inline-block"></span>
        Original Video
      </h2>
      <div className="space-y-4">
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black border border-slate-200 group">
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="flex justify-between items-center px-2">
          <p className="text-xs text-slate-500 italic">
            If the video doesn't play (e.g. Error 153), it may have embedding restrictions.
          </p>
          <a 
            href={`https://www.youtube.com/watch?v=${videoId}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1.5 transition-colors"
          >
            Watch directly on YouTube
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
