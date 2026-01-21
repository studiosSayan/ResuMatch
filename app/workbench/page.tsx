'use client';

import { useAuth } from "@/context/auth-context";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function Workbench() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [originalLatex, setOriginalLatex] = useState<string>("");
  const [optimizedLatex, setOptimizedLatex] = useState<string>("");
  const [isOptimizing, setIsOptimizing] = useState(false);

  const searchParams = useSearchParams();
  const selectedJobTitle = searchParams.get('jobTitle');
  const selectedJobCompany = searchParams.get('jobCompany');

  useEffect(() => {
    if (!loading && !user) {
      toast.error("Please sign in to use the Workbench");
      router.push('/');
    }
  }, [user, loading, router]);

  const handleOptimize = async () => {
    if (!originalLatex) return;
    setIsOptimizing(true);
    setOptimizedLatex(""); // Clear previous result
    
    // Construct prompt with job context if available
    const jobContext = selectedJobTitle ? `\n\nTarget Job: ${selectedJobTitle} at ${selectedJobCompany}` : '';
    
    try {
      const response = await fetch('/api/optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
            originalLatex,
            jobContext // Pass this to API if you update API to handle it, otherwise prompt engineering happens here or in API
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setOptimizedLatex(data.optimizedLatex);
        toast.success("Optimization complete!");
      } else {
        console.error("Optimization failed:", data.error);
        toast.error("Optimization failed. Please try again.");
      }
    } catch (error) {
       console.error("Network error:", error);
       toast.error("Network error. Please try again.");
    } finally {
      setIsOptimizing(false);
    }
  };

  const clearSelection = () => {
      router.push('/workbench');
  };

  if (loading || !user) return null;

  return (
    <div className="min-h-screen bg-peach-light font-sans text-deep-blue flex flex-col">
      
      <main className="flex-grow flex flex-col max-w-7xl mx-auto w-full px-6 py-6 h-[calc(100vh-80px)] md:h-[calc(100vh-80px)]">
        
        {/* Header & Job Selection Banner */}
        <div className="mb-6 flex flex-col gap-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                <h1 className="text-2xl font-bold text-deep-blue flex items-center gap-2">
                    <span className="w-8 h-8 bg-berry-red text-white flex items-center justify-center rounded-lg text-sm">TeX</span>
                    LaTeX Optimization Workbench
                </h1>
                
                {selectedJobTitle ? (
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-berry-red/30 shadow-sm animate-in fade-in slide-in-from-top-2">
                        <span className="text-sm font-medium text-deep-blue">
                            Targeting: <span className="font-bold text-berry-red">{selectedJobTitle}</span>
                            <span className="text-warm-gray mx-1">@</span>
                            {selectedJobCompany}
                        </span>
                        <button 
                            onClick={clearSelection}
                            className="ml-2 p-1 hover:bg-warm-gray/10 rounded-full text-warm-gray hover:text-berry-red transition-colors"
                            title="Clear selection"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                ) : (
                    <div className="text-xs font-medium text-berry-red bg-berry-red/10 px-3 py-1 rounded-full flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        No job selected. Optimization locked.
                    </div>
                )}
            </div>
            
            <div className="text-sm text-warm-gray">Paste your Overleaf LaTeX source below</div>
        </div>
        
        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 h-full pb-20 overflow-y-auto md:overflow-hidden">
          {/* Input Panel */}
          <div className="flex flex-col h-[50vh] md:h-full">
            <label className="mb-2 font-bold text-deep-blue">Original LaTeX Source</label>
            <textarea 
              className="flex-grow w-full p-4 rounded-xl border border-warm-gray/20 bg-white/70 font-mono text-sm resize-none focus:ring-2 focus:ring-deep-blue outline-none shadow-inner"
              placeholder="\documentclass{article}..."
              value={originalLatex}
              onChange={(e) => setOriginalLatex(e.target.value)}
            />
          </div>

          {/* Output Panel */}
          <div className="flex flex-col h-[50vh] md:h-full relative">
             {/* Decorator arrow for large screens */}
            <div className="absolute top-1/2 -left-3 hidden md:block z-10 text-berry-red bg-white rounded-full p-1 shadow-md border border-berry-red/20 transform -translate-y-1/2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </div>

            <label className="mb-2 font-bold text-berry-red flex justify-between items-center">
              <span>Gemma Optimized LaTeX</span>
              {optimizedLatex && <span className="text-xs bg-berry-red text-white px-2 py-0.5 rounded-full">Ready to Copy</span>}
            </label>
             <textarea 
              className="flex-grow w-full p-4 rounded-xl border border-berry-red/30 bg-white font-mono text-sm resize-none focus:ring-2 focus:ring-berry-red outline-none shadow-inner text-deep-blue/80"
              placeholder="Optimized LaTeX will appear here..."
              readOnly
              value={optimizedLatex}
            />
          </div>
        </div>
        
      </main>
      
      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-warm-gray/20 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <span className="text-sm text-warm-gray hidden md:block">
                Gemma Model: <span className="font-semibold">gemma-3-27b-it</span>
            </span>
            
            <div className="flex gap-4 w-full md:w-auto justify-end">
               <button 
                onClick={() => setOriginalLatex('')}
                className="px-6 py-2 border border-warm-gray text-deep-blue rounded hover:bg-warm-gray/10 transition-colors"
               >
                  Clear
              </button>
               {optimizedLatex ? (
                  <button 
                    onClick={() => navigator.clipboard.writeText(optimizedLatex)}
                    className="px-8 py-2 bg-berry-red text-white rounded font-bold shadow-lg hover:bg-[#8F2E4F] transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                    Copy to Clipboard
                  </button>
               ) : (
                 <button 
                    onClick={handleOptimize}
                    disabled={!originalLatex || isOptimizing || !selectedJobTitle}
                    title={!selectedJobTitle ? "Please select a job from the Dashboard" : ""}
                    className={`px-8 py-2 bg-deep-blue text-white rounded font-bold shadow-lg transition-all flex items-center gap-2 ${
                        (!originalLatex || isOptimizing || !selectedJobTitle) 
                            ? 'opacity-50 cursor-not-allowed bg-warm-gray' 
                            : 'hover:scale-105'
                    }`}
                  >
                    {isOptimizing ? 'Optimizing...' : 'Run Gemma Optimizer'}
                  </button>
               )}
            </div>
        </div>
      </div>
    </div>
  );
}
