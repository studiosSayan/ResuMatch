import { model } from "@/lib/google-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { originalLatex } = await req.json();

    if (!originalLatex) {
      return NextResponse.json({ error: "Missing originalLatex" }, { status: 400 });
    }
    
    // In a real scenario, we would also take the 'Job Description' to tailor the resume.
    // For this MVP, we will simulate the targeted optimization or assume generic improvement.
    // Or we could hardcode a target role for the demo context.
    
    const prompt = `
      You are an expert Resume Optimizer and LaTeX specialist.
      Your task is to take the following raw LaTeX resume content and optimize it for a "Senior React Developer" role.
      
      Guidelines:
      1. Improve the professional summary to highlight React, TypeScript, and Scalability.
      2. Refine bullet points to be action-oriented (e.g., "Led", "Architected", "Optimized").
      3. Ensure the output is VALID, COMPILED-READY LaTeX code.
      4. Do NOT include markdown code blocks (like \`\`\`latex). Just return the raw LaTeX code.
      5. Add a comment at the top: "% Optimized by ResuMatch AI (Gemma 3)"
      
      Original LaTeX:
      ${originalLatex}
    `;

    if (!model) {
        return NextResponse.json({ error: "Google AI API Key not configured" }, { status: 500 });
    }

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Cleanup if model returns markdown ticks
    text = text.replace(/^```latex/, '').replace(/^```/, '').replace(/```$/, '');

    return NextResponse.json({ optimizedLatex: text });
  } catch (error) {
    console.error("Error optimizing resume:", error);
    return NextResponse.json({ error: "Failed to optimize resume" }, { status: 500 });
  }
}
