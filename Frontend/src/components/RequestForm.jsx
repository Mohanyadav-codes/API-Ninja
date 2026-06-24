import React from 'react';

// Accept the props passed down from App.jsx
const RequestForm = ({ url, setUrl, method, setMethod, onSendRequest, isLoading }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 bg-gray-800 p-3 rounded-lg border border-gray-700 shadow-2xl font-mono">
      {/* Method Dropdown */}
      <div className="relative w-full sm:w-auto">
        <select 
          value={method} // Wired up to React state
          onChange={(e) => setMethod(e.target.value)} // Updates state on change
          className="w-full sm:w-auto appearance-none bg-gray-900 text-emerald-400 border border-gray-600 outline-none px-4 py-2.5 rounded focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-bold uppercase cursor-pointer transition-all"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        {/* Custom dropdown arrow */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>

      {/* URL Input */}
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        type="text"
        placeholder="https://api.example.com/v1/endpoint"
        className="flex-1 w-full bg-gray-900 text-gray-200 placeholder-gray-600 border border-gray-600 outline-none px-4 py-2.5 rounded focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
      />

      {/* Send Button */}
      <button 
        onClick={onSendRequest}
        disabled={isLoading}
        className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-8 rounded transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'SENDING...' : 'SEND'}
      </button>
    </div>
  );
};

export default RequestForm;