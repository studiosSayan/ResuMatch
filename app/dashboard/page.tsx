import DashboardClient from "@/components/dashboard-client";
import { fetchJobs, Job } from "@/lib/job-fetcher";

// Next.js caching: revalidate every hour
// export const revalidate = 3600; 
export const dynamic = 'force-dynamic'; 

export default async function Dashboard() {
  const jobs: Job[] = await fetchJobs();
  return <DashboardClient jobs={jobs} />;
}
