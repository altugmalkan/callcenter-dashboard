# AI Receptionist Landing Page

A high-converting pre-launch landing page for an AI receptionist service, built with Next.js 14, Tailwind CSS, and Aceternity UI components.

## Features

- **Modern, Premium Design**: Dark theme with "Spotlight" effects, Bento Grid layout, and Infinite Moving Cards.
- **Interactive Elements**: Lost Revenue Calculator to engage visitors.
- **High Performance**: Optimized for speed and mobile responsiveness.
- **Email Collection**: Integrated with Supabase and Resend for waitlist management.
- **Analytics Ready**: Placeholder for PostHog/Plausible integration.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v3.4 (with v4 syntax support via postcss)
- **UI Components**: Shadcn UI, Aceternity UI
- **Database**: Supabase
- **Email**: Resend
- **Validation**: Zod + React Hook Form

## Getting Started

1.  **Clone the repository**

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Set up Environment Variables**

    Create a `.env.local` file in the root directory:

    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
    RESEND_API_KEY=your_resend_api_key
    ```

4.  **Run the development server**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).

1.  Push your code to a Git repository (GitHub, GitLab, Bitbucket).
2.  Import the project into Vercel.
3.  Add the environment variables in the Vercel dashboard.
4.  Deploy!

## Database Schema (Supabase)

Create a table named `waitlist` with the following columns:

-   `id` (int8, primary key)
-   `created_at` (timestamptz, default: now())
-   `email` (text, unique)
-   `business_name` (text)
-   `business_type` (text)
-   `phone` (text, optional)
-   `message` (text, optional)
