import { Button } from "@/components/ui/button"
import { Phone, Calendar, MessageSquare, ShieldCheck } from "lucide-react"
import { CheckCircle2, Play } from "lucide-react";
import { FadeIn } from "./FadeIn";

const benefits = [
    {
        title: "24/7 Availability",
        description: "Never miss a call, even at 3 AM or during lunch rush.",
        icon: "🕒",
        color: "text-primary"
    },
    {
        title: "Instant Reservations",
        description: "AI handles bookings directly into your system.",
        icon: "📅",
        color: "text-secondary"
    },
    {
        title: "Multi-Language",
        description: "Fluent in Turkish and English with perfect accents.",
        icon: "🗣️",
        color: "text-accent"
    },
    {
        title: "Cost Effective",
        description: "A fraction of the cost of a human receptionist.",
        icon: "💰",
        color: "text-green-500"
    },
];

export default function Solution() {
    return (
        <section className="bg-background py-20 lg:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <FadeIn direction="right">
                        <div className="relative aspect-video overflow-hidden rounded-2xl bg-card shadow-2xl ring-1 ring-white/10 group cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-50 group-hover:opacity-70 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="rounded-full bg-white/10 p-4 backdrop-blur-sm transition-transform group-hover:scale-110">
                                    <Play className="h-12 w-12 text-white fill-current" />
                                </div>
                                <p className="text-muted-foreground">
                                    Connects directly to your calendar or booking system to schedule customers automatically.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-4 group">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent border border-accent/20 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                <MessageSquare className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-foreground">Answers Common Questions</h3>
                                <p className="text-muted-foreground">
                                    "Do you have vegan options?", "Where are you located?" - handled without bothering you.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-4 group">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success border border-success/20 group-hover:bg-success group-hover:text-white transition-colors duration-300">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-foreground">Filters Spam Calls</h3>
                                <p className="text-muted-foreground">
                                    Politely screens out robocalls and telemarketers so you only talk to real customers.
                                </p>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Button variant="outline" size="lg" className="font-bold border-white/10 text-foreground hover:bg-white/5 hover:text-primary transition-colors">
                                See All Features
                            </Button>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    )
}
