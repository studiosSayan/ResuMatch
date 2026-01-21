import Link from 'next/link';

interface JobCardProps {
  id: string;
  title: string;
  company: string;
  location: string;
  source: string;
  type: string;
  published: string;
}

export default function JobCard({ id, title, company, location, source, type, published }: JobCardProps) {
  return (
    <div className="bg-[#EEE2DC] border border-warm-gray/30 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
        {/* Subtle decorative touch */}
        <div className="absolute top-0 right-0 w-2 h-2 bg-berry-red/50 rounded-bl-full" />
        
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-deep-blue group-hover:text-berry-red transition-colors mb-1">{title}</h3>
          <p className="text-deep-blue/80 font-medium">{company}</p>
        </div>
        <span className="text-xs font-semibold px-2 py-1 bg-warm-gray/20 text-deep-blue rounded text-nowrap">
          {source}
        </span>
      </div>
      
      <div className="flex items-center gap-4 text-sm text-deep-blue/70 mb-6 flex-wrap">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {location}
        </span>
        <span className="flex items-center gap-1">
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          {type}
        </span>
        <span className="flex items-center gap-1 text-warm-gray font-medium ml-auto">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          {new Date(published).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
      </div>
      
      <div className="flex gap-3">
        <Link href={`/jobs/${id}`} className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-deep-blue text-deep-blue font-medium rounded hover:bg-deep-blue/5 transition-colors text-sm">
          View Details
        </Link>
        <Link 
          href={`/workbench?jobId=${encodeURIComponent(id)}&jobTitle=${encodeURIComponent(title)}&jobCompany=${encodeURIComponent(company)}`}
          className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-berry-red text-white font-medium rounded hover:bg-[#8F2E4F] transition-colors text-sm shadow-sm"
        >
          Optimize Resume
        </Link>
      </div>
    </div>
  );
}
