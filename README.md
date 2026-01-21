# ResuMatch 🚀

**The Intelligent Job Search Companion**

ResuMatch is a modern, AI-powered platform that bridges the gap between finding a job and applying for it. It aggregates remote job listings and features a powerful **Optimization Workbench** powered by **Google Gemma 3**, allowing you to instantly tailor your LaTeX resume for specific roles.

![ResuMatch Banner](https://cdn.discordapp.com/attachments/931437740472533032/1463519660438982848/lwknLEE.png?ex=69722065&is=6970cee5&hm=be485e05bb265cf7309155acd28e33603b83a6214e8242704875d2b03a6ac60e&s)

## ✨ Key Features

- **🔍 Aggregated Job Search**: Real-time job feed from Himalayas, Remotive, WeWorkRemotely, and more.
- **🧠 AI-Powered Workbench**: Select any job and use **Google Gemma 3 (27B)** to rewrite your LaTeX resume automatically.
- **📱 Fully Responsive**: sleek, mobile-first design with collapsible filters and persistent search.
- **⚡ High Performance**: Built with Next.js 14, Server-Side Rendering (SSR), and advanced caching.
- **🔒 Secure**: Integrated Firebase Authentication for user sessions.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **AI Model**: [Google Gemma 3](https://ai.google.dev/gemma) (via Google AI SDK)
- **Auth**: [Firebase Authentication](https://firebase.google.com/)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🚀 Getting Started

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/studiosSayan/ResuMatch.git
    cd ResuMatch
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Configure Environment**:
    Create a `.env.local` file in the root directory and add your keys:

    ```bash
    GOOGLE_API_KEY=your_gemini_api_key
    NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
    # ... (Add other Firebase config keys)
    ```

4.  **Run Locally**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to see the app.

## 🏆 Hackathon Submission

This project was built for the [Hackathon Name]. It demonstrates the power of **Gemma 3** in practical, real-world workflows.

## 📄 License

MIT
