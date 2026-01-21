'use client';

import JobCard from "@/components/job-card";
import { Job } from "@/lib/job-fetcher";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import { toast } from "sonner";
import { User } from "lucide-react";

interface DashboardClientProps {
  jobs: Job[];
}

export default function DashboardClient({ jobs }: DashboardClientProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Filter States
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false); // Mobile toggle
  
  // Pagination & Sorting States
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const itemsPerPage = 10;
  
  // Extract unique filters
  const uniqueSources = useMemo(() => Array.from(new Set(jobs.map(j => j.source))).filter(Boolean), [jobs]);
  const uniqueTypes = useMemo(() => Array.from(new Set(jobs.map(j => j.type))).filter(Boolean), [jobs]);
  const uniqueLocations = useMemo(() => {
    // Normalize locations slightly to avoid duplicates like "Remote" and "Remote "
    return Array.from(new Set(jobs.map(j => j.location.trim()))).filter(Boolean).sort();
  }, [jobs]);

  useEffect(() => {
    if (!loading && !user) {
      toast.error("Please sign in to view the Dashboard");
      router.push('/');
    }
  }, [user, loading, router]);

  const toggleFilter = (item: string, currentList: string[], setter: (val: string[]) => void) => {
    if (currentList.includes(item)) {
      setter(currentList.filter(i => i !== item));
    } else {
      setter([...currentList, item]);
    }
  };

  const filteredJobs = useMemo(() => {
    let result = jobs.filter(job => {
      // 1. Search Query
      if (searchQuery) {
          const query = searchQuery.toLowerCase();
          const titleMatch = job.title.toLowerCase().includes(query);
          const companyMatch = job.company.toLowerCase().includes(query);
          if (!titleMatch && !companyMatch) return false;
      }

      // 2. Filters
      const matchSource = selectedSources.length === 0 || selectedSources.includes(job.source);
      const matchType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
      
      // Location matching (exact or partial)
      const matchLocation = selectedLocations.length === 0 || selectedLocations.some(loc => job.location.includes(loc));

      return matchSource && matchType && matchLocation;
    });

    // Sorting
    result = result.sort((a, b) => {
      const dateA = new Date(a.published).getTime();
      const dateB = new Date(b.published).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [jobs, selectedSources, selectedTypes, selectedLocations, searchQuery, sortOrder]);

  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredJobs.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredJobs, currentPage]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedSources, selectedTypes, selectedLocations, searchQuery, sortOrder]);

  if (loading) {
    return <div className="min-h-screen bg-peach-light flex items-center justify-center text-deep-blue">Loading session...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-peach-light font-sans text-deep-blue">
      
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto p-6 gap-8">
        

        {/* Sidebar */}
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
           {/* Profile Summary - Desktop Only */}
           <div className="hidden md:block bg-white/50 backdrop-blur-sm p-6 rounded-lg border border-warm-gray/20">
             <div className="flex items-center gap-3 mb-4">
               <div className="w-12 h-12 rounded-full bg-deep-blue text-white flex items-center justify-center overflow-hidden flex-shrink-0">
                 {user.photoURL ? (
                     <img src={user.photoURL} alt={user.displayName || "User"} className="w-full h-full object-cover" />
                 ) : (
                     <User size={24} />
                 )}
               </div>
               <div className="min-w-0">
                 <h3 className="font-bold text-lg truncate">{user.displayName || "User"}</h3>
                 <p className="text-sm text-warm-gray truncate" title={user.email || ''}>{user.email}</p>
               </div>
             </div>
           </div>

           {/* Mobile: Search Bar (Permanent) */}
           <div>
              <h4 className="font-bold text-deep-blue mb-3 uppercase text-sm tracking-wider md:block hidden">Search</h4>
              <div className="relative">
                  <input 
                    type="text"
                    placeholder="Search jobs..."
                    className="w-full p-2 pl-3 pr-8 rounded border border-warm-gray/30 text-sm focus:ring-2 focus:ring-berry-red outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-warm-gray hover:text-deep-blue"
                      >
                          ✕
                      </button>
                  )}
              </div>
           </div>
           
           {/* Mobile: Filter Toggle */}
           <div className="md:hidden">
             <button 
               onClick={() => setShowFilters(!showFilters)}
               className="flex items-center justify-between w-full py-2 px-3 bg-white/50 border border-warm-gray/30 rounded text-deep-blue font-medium"
             >
               <span>Filters</span>
               <span className={`transform transition-transform ${showFilters ? 'rotate-180' : ''}`}>▼</span>
             </button>
           </div>
           
           {/* Filters Container - Collapsible on Mobile, always visible on Desktop */}
           <div className={`space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
             
             {/* Sources */}
             <div>
               <h4 className="font-bold text-deep-blue mb-3 uppercase text-sm tracking-wider">Sources</h4>
               <div className="space-y-2 text-sm text-deep-blue/80 max-h-40 overflow-y-auto custom-scrollbar">
                 {uniqueSources.map(source => (
                   <label key={source} className="flex items-center gap-2 cursor-pointer hover:text-berry-red">
                     <input 
                       type="checkbox" 
                       className="rounded text-deep-blue focus:ring-berry-red"
                       checked={selectedSources.includes(source)}
                       onChange={() => toggleFilter(source, selectedSources, setSelectedSources)}
                     /> 
                     {source}
                   </label>
                 ))}
                 {uniqueSources.length === 0 && <span className="text-warm-gray italic">No sources found</span>}
               </div>
             </div>
             
             {/* Job Type */}
              <div>
               <h4 className="font-bold text-deep-blue mb-3 uppercase text-sm tracking-wider">Job Type</h4>
               <div className="space-y-2 text-sm text-deep-blue/80">
                  {uniqueTypes.map(type => (
                   <label key={type} className="flex items-center gap-2 cursor-pointer hover:text-berry-red">
                     <input 
                       type="checkbox" 
                       className="rounded text-deep-blue focus:ring-berry-red"
                       checked={selectedTypes.includes(type)}
                       onChange={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                     /> 
                     {type}
                   </label>
                 ))}
               </div>
             </div>
             
             {/* Location */}
             <div>
               <h4 className="font-bold text-deep-blue mb-3 uppercase text-sm tracking-wider">Location</h4>
               <div className="space-y-2 text-sm text-deep-blue/80 max-h-48 overflow-y-auto custom-scrollbar">
                  {uniqueLocations.map(loc => (
                   <label key={loc} className="flex items-center gap-2 cursor-pointer hover:text-berry-red">
                     <input 
                       type="checkbox" 
                       className="rounded text-deep-blue focus:ring-berry-red"
                       checked={selectedLocations.includes(loc)}
                       onChange={() => toggleFilter(loc, selectedLocations, setSelectedLocations)}
                     /> 
                     {loc}
                   </label>
                 ))}
               </div>
             </div>
           </div>

        </aside>
        
        {/* Main Feed */}
        <main className="flex-grow">
          <div className="flex justify-between items-end mb-6">
             <div className="space-y-1">
               <h2 className="text-3xl font-bold text-deep-blue">Latest Opportunities</h2>
               <span className="text-sm text-warm-gray">Showing {paginatedJobs.length} of {filteredJobs.length} jobs</span>
             </div>
             <div>
                <select 
                  className="bg-white border border-warm-gray/30 rounded px-3 py-1 text-sm text-deep-blue focus:outline-none focus:ring-1 focus:ring-berry-red"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
             </div>
          </div>
         
          <div className="grid grid-cols-1 gap-4">
            {paginatedJobs.length > 0 ? (
               paginatedJobs.map(job => (
                <JobCard 
                  key={job.id} 
                  id={encodeURIComponent(job.id)}
                  title={job.title}
                  company={job.company}
                  location={job.location}
                  source={job.source}
                  type={job.type}
                  published={job.published}
                />
              ))
            ) : (
              <p className="text-warm-gray text-lg">No jobs found matching filters.</p>
            )}
          </div>
          
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-8 gap-4">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg border border-warm-gray/30 text-deep-blue disabled:opacity-50 disabled:cursor-not-allowed hover:bg-warm-gray/10 transition-colors"
              >
                Previous
              </button>
              <span className="text-deep-blue font-medium">
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg border border-warm-gray/30 text-deep-blue disabled:opacity-50 disabled:cursor-not-allowed hover:bg-warm-gray/10 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </main>
        
      </div>
    </div>
  );
}
