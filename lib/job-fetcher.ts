import Parser from 'rss-parser';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  source: string;
  published: string;
  type: string;
  categories: string[];
}

const parser = new Parser();

const FEEDS = [
  { name: 'Himalayas', url: 'https://himalayas.app/jobs/rss', type: 'himalayas' },
  { name: 'Remotive', url: 'https://remotive.com/remote-jobs/feed', type: 'remotive' },
  { name: 'WeWorkRemotely', url: 'https://weworkremotely.com/remote-jobs.rss', type: 'wwr' },
  { name: 'Jobicy', url: 'https://jobicy.com/?feed=job_feed', type: 'jobicy' },
  // SmartRemoteJobs feed often has CORS/content type issues, keeping it as fallback or server-side only
  { name: 'SmartRemoteJobs', url: 'https://www.smartremotejobs.com/feed/all.rss', type: 'smart' }
];

import { unstable_cache } from 'next/cache';

export async function fetchJobsUncached(): Promise<Job[]> {
  const allJobs: Job[] = [];

  const promises = FEEDS.map(async (feedSource) => {
    try {
      const feed = await parser.parseURL(feedSource.url);
      
      const sourceJobs = feed.items.map((item) => {
        // Normalization logic
        let type = 'Full-time'; // Default
        const lowerTitle = item.title?.toLowerCase() || '';
        if (lowerTitle.includes('contract')) type = 'Contract';
        if (lowerTitle.includes('part-time')) type = 'Part-time';

        // Extract company and location if embedded in title (common in some RSS)
        // Heuristics vary by feed.
        // Improved Heuristics for Company & Location
        let company = 'Unknown Company';
        let location = 'Remote';

        // 1. Try to extract from title patterns: "Role at Company" or "Role @ Company"
        // Most common pattern in aggregators
        const atSeparators = [' at ', ' @ ', ' - ', ' | '];
        for (const sep of atSeparators) {
             if (item.title && item.title.toLowerCase().includes(sep)) {
                 const parts = item.title.split(new RegExp(sep, 'i')); // Case insensitive split
                 if (parts.length > 1) {
                     // Heuristic: Company is usually the last part or 2nd part
                     const potentialCompany = parts[parts.length - 1].trim();
                     // Avoid if it looks like a location or job type
                     if (potentialCompany.length < 50 && !potentialCompany.toLowerCase().includes('remote')) {
                         company = potentialCompany;
                         // Remove company from title for cleaner display? Optional, keeping raw title for now.
                         break; 
                     }
                 }
             }
        }
        
        // 2. Specific Feed Overrides
        if (feedSource.type === 'remotive' && item.title) {
             // Remotive format often: "Role at Company (Location)"
             // We already catch "at Company", but let's handle parentheses for location logic if needed
        }
        
        if (feedSource.type === 'wwr' && item.creator) {
            // WWR often puts company in 'creator' field
             company = item.creator;
        }

        // 3. Fallback to creator field if still unknown
        if (company === 'Unknown Company' && item.creator) {
            company = item.creator;
        }
        
        // 4. Clean up company name (remove parentheses like (Remote) if attached)
        company = company.replace(/\(.*\)/, '').trim();

        return {
          id: item.guid || item.link || Math.random().toString(36),
          title: item.title || 'Untitled Job',
          company: company,
          location: location, // Most RSS feeds in this list are remote-centric
          description: item.content || item.contentSnippet || '',
          url: item.link || '',
          source: feedSource.name,
          published: item.isoDate || item.pubDate || new Date().toISOString(),
          type,
          categories: item.categories || []
        };
      });
      return sourceJobs;
    } catch (error) {
      console.error(`Error fetching feed ${feedSource.name}:`, error);
      return [];
    }
  });

  const results = await Promise.all(promises);
  results.forEach(jobs => allJobs.push(...jobs));
  
  // Sort by date descending
  return allJobs.sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime());
}

// Cache the result for 1 hour (3600 seconds)
export const fetchJobs = unstable_cache(
  async () => fetchJobsUncached(),
  ['jobs-feed'],
  { revalidate: 3600 }
);

export async function getJobById(id: string): Promise<Job | undefined> {
  const jobs = await fetchJobs();
  // Decode ID if it was encoded in URL
  const decodedId = decodeURIComponent(id);
  return jobs.find(job => job.id === decodedId || job.id === id);
}
