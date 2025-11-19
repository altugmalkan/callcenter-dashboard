import Hero from "@/components/Hero"
import Problem from "@/components/Problem"
import Solution from "@/components/Solution"
import HowItWorks from "@/components/HowItWorks"
import Pricing from "@/components/Pricing"
import Testimonials from "@/components/Testimonials"
import FAQ from "@/components/FAQ"
import SignupForm from "@/components/SignupForm"

import { Navbar } from "@/components/Navbar";

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-hidden relative">
            <Navbar />
            <Hero />
            <Problem />
            <Solution />
            <HowItWorks />
            <Pricing />
            <Testimonials />
            <FAQ />
            <SignupForm />

            <footer className="bg-gray-900 py-12 text-center text-gray-400">
                <div className="container mx-auto px-4">
                    <p className="mb-4">&copy; {new Date().getFullYear()} AI Receptionist. All rights reserved.</p>
                    <p className="text-sm">Made with ❤️ in Turkey</p>
                </div>
            </footer>
        </main>
    )
}
