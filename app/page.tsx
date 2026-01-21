import Link from 'next/link';

export default function Home() {
  // We need to access auth context, but Home is a Server Component by default in app dir if no 'use client'.
  // We should make it a client component or extract the button. 
  // For simplicity, let's make the page client-side for this MVP interaction, 
  // or better, standard pattern: keep page server, make button client.
  // Actually, 'page.tsx' can be 'use client' for the landing interaction.
  
  return <LandingClient />;
}

// Extracting client logic to avoid making the whole page client if we had heavy server data, 
// but here it's static content mainly.
import LandingClient from "@/components/landing-client";
