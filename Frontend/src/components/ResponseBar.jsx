import React, { useState } from 'react';

const ResponseBar = ({ response }) => {
  // 1. Add state for the visual "Copied!" feedback
  const [copied, setCopied] = useState(false);

  const formatBody = (body) => {
    if (!body) return '// Waiting for your first request...';
    if (typeof body === 'string') return body;
    return JSON.stringify(body, null, 2);
  };

  // 2. The copy handler function
  const handleCopy = async () => {
    if (!response.body) return;
    
    try {
      const textToCopy = typeof response.body === 'string' 
        ? response.body 
        : JSON.stringify(response.body, null, 2);
        
      await navigator.clipboard.writeText(textToCopy);
      
      // Show "Copied!" for 2 seconds
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="mt-8 flex flex-col gap-4 font-mono w-full">
      {/* Response Meta Info */}
      <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 border-b border-gray-800 pb-3">
        <div className="flex items-center gap-2">
          <span>Status:</span>
          <span className={`font-bold px-2 py-0.5 rounded ${
            response.status >= 200 && response.status < 300 
              ? 'text-emerald-400 bg-emerald-400/10' 
              : response.status 
                ? 'text-red-400 bg-red-400/10' 
                : 'text-gray-500'
          }`}>
            {response.status || '---'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span>Time:</span>
          <span className="text-cyan-400 font-bold">
            {response.time ? `${response.time} ms` : '---'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span>Size:</span>
          <span className="text-cyan-400 font-bold">
            {response.size ? `${response.size} KB` : '---'}
          </span>
        </div>
      </div>

      {/* Code Editor / Body Window */}
      <div className="relative group">
        {/* Window Header with Copy Button */}
        <div className="absolute top-0 left-0 w-full bg-gray-800 rounded-t-lg h-10 flex items-center justify-between px-4 border-b border-gray-700">
          
          {/* Mac-style buttons & filename */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-xs text-gray-500 select-none">response.json</span>
          </div>

          {/* 3. The Copy Button */}
          <button 
            onClick={handleCopy}
            disabled={!response.body}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded transition-all ${
              copied 
                ? 'text-emerald-400 bg-emerald-400/10' 
                : 'text-gray-400 hover:text-white hover:bg-gray-700 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400'
            }`}
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                COPIED!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                COPY
              </>
            )}
          </button>

        </div>

        {/* JSON Output Area */}
        <div className="bg-[#0d1117] pt-12 p-4 rounded-lg border border-gray-700 h-80 overflow-y-auto shadow-inner">
          <pre className={`text-sm leading-relaxed whitespace-pre-wrap ${!response.body ? 'text-gray-500' : 'text-gray-200'}`}>
            {formatBody(response.body)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ResponseBar;