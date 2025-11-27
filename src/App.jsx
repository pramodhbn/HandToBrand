import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import SampleRequirements from './components/SampleRequirements';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AnalysisResult from './components/AnalysisResult';
import { analyzeHandwriting } from './services/ai';

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const result = await analyzeHandwriting(file);
      setAnalysisResult(result);

      // Scroll to result
      setTimeout(() => {
        const resultElement = document.getElementById('analysis-result');
        if (resultElement) {
          resultElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (err) {
      console.error(err);
      // Show the actual error message to help debugging
      setError(err.message || "Failed to analyze handwriting. Please check your API key and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero onUpload={handleUpload} isAnalyzing={isAnalyzing} />

        {error && (
          <div className="container" style={{ padding: '1rem 0' }}>
            <div style={{
              background: '#fee2e2',
              border: '1px solid #ef4444',
              color: '#b91c1c',
              padding: '1rem',
              borderRadius: 'var(--radius-sm)',
              textAlign: 'center'
            }}>
              {error}
            </div>
          </div>
        )}

        {analysisResult ? (
          <AnalysisResult result={analysisResult} onReset={handleReset} />
        ) : (
          <>
            <Features />
            <HowItWorks />
            <SampleRequirements />
            <CTA />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;



