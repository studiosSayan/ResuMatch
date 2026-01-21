# ResuMatch - Hackathon Submission Details

## 🚀 Solution Description (100 Words)

**ResuMatch** is an intelligent job search companion that bridges the gap between finding a role and applying for it. Built for the modern job seeker, it aggregates remote listings from top platforms into a real-time, searchable dashboard.

The core innovation is the **Optimization Workbench**, powered by **Google's Gemma 3** model. Users can select a specific job, and ResuMatch instantly tailors their LaTeX resume to match the role's requirements, optimizing keywords and impact statements. Secured by **Firebase Authentication** and wrapped in a premium, responsive UI, ResuMatch turns a generic application process into a targeted, AI-driven strategy.

---

## 🛠️ Google Technologies Used

1.  **Google Gemma 3 (`gemma-3-27b-it`)**:
    - The core intelligence engine. We leverage the massive 27B parameter variant of Gemma 3 via the Google AI SDK to analyze job descriptions and intelligently rewrite LaTeX resume code. It understands context, formatting, and industry-specific keywords to maximize application relevance.

2.  **Firebase Authentication**:
    - Provides secure, seamless Google Sign-In for users. It manages user sessions and protects the Workbench and Dashboard routes, ensuring a safe and personalized experience.

3.  **Google Generative AI SDK**:
    - The bridge between our Next.js backend and the Gemma model, enabling fast streaming responses and robust error handling for the AI features.

4.  **Google Fonts**:
    - Utilizes _Inter_ and _Space Grotesk_ via `next/font` for a highly readable, performance-optimized, and aesthetically premium user interface.
