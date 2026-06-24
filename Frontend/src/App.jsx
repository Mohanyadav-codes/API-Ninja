import React, { useState } from 'react';
import RequestForm from './components/RequestForm.jsx';
import ResponseBar from './components/ResponseBar.jsx';
import './App.css'; 

function App() {
  // 1. All state lives in the parent component
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [response, setResponse] = useState({
    status: null,
    time: null,
    size: null,
    body: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 2. The fetch logic lives here so it can update the parent's state
  const handleSendRequest = async () => {
    if (!url) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError(null); // Clear previous errors
    const startTime = performance.now();

    try {
      const res = await fetch(url, { method });

      const endTime = performance.now();
      const duration = endTime - startTime;

      let data;
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        data = await res.text();
      }

      const sizeInBytes = new Blob([JSON.stringify(data)]).size;
      const sizeInKB = (sizeInBytes / 1024).toFixed(2);

      setResponse({
        status: res.status,
        time: duration.toFixed(2),
        size: sizeInKB,
        body: data, // Fixed typo: was bodY
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-cyan-500/30">
      <div className="w-full max-w-5xl">
        
        {/* App Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-mono font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              API_NINJA
          </h1>
          <p className="text-gray-500 font-mono text-sm mt-2 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            System ready. Construct your request.
          </p>
          {/* Display basic errors here if they happen */}
          {error && <p className="text-red-500 font-mono text-sm mt-2">Error: {error}</p>}
        </header>

        {/* Main Interface */}
        <main>
          <RequestForm 
            url={url}
            setUrl={setUrl}
            method={method}
            setMethod={setMethod}
            onSendRequest={handleSendRequest}
            isLoading={loading}
          />
          <ResponseBar response={response} />
        </main>

      </div>
    </div>
  );
}

export default App;