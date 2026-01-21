'use client';

import { useAuth } from "@/context/auth-context";

export default function LandingClient() {
  const { signInWithGoogle } = useAuth();

  return (
    <div className="min-h-screen flex flex-col font-sans text-deep-blue">
      
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 md:px-0">
        <div className="max-w-3xl space-y-8 animate-in fade-in zoom-in duration-700">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-deep-blue">
            Ride the Career Wave. <br />
            <span className="text-berry-red">Optimize with Gemma.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-warm-gray font-light max-w-2xl mx-auto">
            Aggregating jobs via XML sources and tailoring your resume instantly using Google's Gemma AI.
          </p>
          
          <div className="pt-8">
            <button 
              onClick={() => signInWithGoogle()}
              className="bg-deep-blue text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-3 mx-auto"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z"
                />
              </svg>
              Sign in with Google
            </button>
          </div>
        </div>
      </main>
      
      <footer className="py-6 text-center text-warm-gray text-sm">
        <p>Powered by Google Cloud & Firebase</p>
      </footer>
    </div>
  );
}
