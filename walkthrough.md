# AI Call Center Landing Page - Walkthrough

## Overview
This is a high-converting landing page for an AI Receptionist service, designed to validate market demand. It includes a hero section, problem/solution breakdown, revenue calculator, pricing, testimonials, FAQ, and a signup form integrated with Supabase and Resend.

## Features
- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **Interactive Calculator**: Estimate lost revenue from missed calls.
- **Signup Form**: Validated with Zod, submits to Supabase, and sends confirmation emails via Resend.
- **Components**: Custom UI components (Button, Input, Accordion, Slider) built with Radix UI primitives and Tailwind.

## Setup Instructions

1. **Environment Variables**:
   Create a `.env.local` file in the root directory with the following keys:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   RESEND_API_KEY=your_resend_api_key
   NEXT_PUBLIC_POSTHOG_KEY=your_posthog_key
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

## Verification Steps

### 1. Form Submission
- Go to the bottom of the page (or click "Get Early Access").
- Fill out the form with valid data.
- Click "Get Early Access".
- Verify redirection to `/thank-you`.
- Check Supabase `waitlist` table for the new entry.
- Check email inbox for the confirmation email.

### 2. Revenue Calculator
- Scroll to the "Lost Revenue Calculator" section.
- Adjust the "Missed calls per week" slider.
- Change the "Average Order Value".
- Verify the "You are losing approximately" amount updates correctly (Calls * Value * 4).

### 3. Mobile Responsiveness
- Open the page in a mobile browser or DevTools mobile view.
- Verify that the Hero text is readable.
- Check that the Calculator stacks correctly.
- Ensure the Pricing table is scrollable or stacked.
- Verify that the Signup Form is easy to fill out on mobile.

## Key Files
- [page.tsx](file:///Users/altugmalkan/Projects/callcenter/app/page.tsx): Main landing page assembling all sections.
- [SignupForm.tsx](file:///Users/altugmalkan/Projects/callcenter/components/SignupForm.tsx): Form logic and validation.
- [route.ts](file:///Users/altugmalkan/Projects/callcenter/app/api/signup/route.ts): API endpoint for handling submissions.
- [Problem.tsx](file:///Users/altugmalkan/Projects/callcenter/components/Problem.tsx): Contains the revenue calculator logic.
