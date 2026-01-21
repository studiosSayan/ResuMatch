import Link from 'next/link';

interface GemmaBannerProps {
    id?: string;
    title?: string;
    company?: string;
}

export default function GemmaBanner({ id, title, company }: GemmaBannerProps) {
  const workbenchUrl = id 
    ? `/workbench?jobId=${encodeURIComponent(id)}&jobTitle=${encodeURIComponent(title || '')}&jobCompany=${encodeURIComponent(company || '')}`
    : '/workbench';

  return (
    <div className="mt-12 bg-berry-red rounded-xl p-8 text-center text-white shadow-lg transform transition-all hover:scale-[1.01]">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-left">
          <h3 className="text-2xl font-bold mb-2">Want this job?</h3>
          <p className="text-white/90 text-lg">Let Gemma AI tailor your resume to match these requirements.</p>
        </div>
        
        <Link 
          href={workbenchUrl}
          className="bg-white text-berry-red px-8 py-4 rounded-full font-bold text-lg hover:bg-peach-light hover:shadow-xl transition-all flex-shrink-0"
        >
          Run Gemma Optimizer API
        </Link>
      </div>
    </div>
  );
}
