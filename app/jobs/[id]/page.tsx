import GemmaBanner from "@/components/gemma-banner";
import Link from 'next/link';
import { getJobById } from "@/lib/job-fetcher";
import { notFound } from "next/navigation";

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-peach-light font-sans text-deep-blue pb-20">
      
      <main className="max-w-4xl mx-auto px-6 mt-8">
        <Link href="/dashboard" className="text-warm-gray hover:text-deep-blue mb-6 inline-flex items-center gap-2">
          ← Back to Dashboard
        </Link>
        
        <div className="bg-[#EEE2DC] p-8 rounded-2xl shadow-sm border border-warm-gray/10 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-deep-blue" />
             
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-deep-blue mb-2">{job.title}</h1>
              <div className="flex items-center gap-4 text-warm-gray text-lg">
                <span className="font-semibold text-deep-blue/80">{job.company}</span>
                <span>•</span>
                <span>{job.location}</span>
                 <span>•</span>
                <span className="text-sm border border-warm-gray/30 px-2 py-0.5 rounded text-deep-blue/60">{job.source}</span>
              </div>
            </div>
            {job.url && (
              <a 
                href={job.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="border border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Apply Now
              </a>
            )}
          </div>
          
          <div className="prose prose-lg prose-blue max-w-none text-deep-blue/80">
            <h3 className="text-deep-blue font-bold">Job Description</h3>
            <div 
              className="whitespace-pre-line leading-relaxed"
              dangerouslySetInnerHTML={{ __html: job.description }} 
            />
          </div>
          
          <GemmaBanner id={job.id} title={job.title} company={job.company} />
          
        </div>
      </main>
    </div>
  );
}
