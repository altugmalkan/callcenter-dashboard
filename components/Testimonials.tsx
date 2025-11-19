import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { FadeIn } from "./FadeIn";

const testimonials = [
    {
        quote: "I used to miss 5-10 calls a day during lunch rush. Now, the AI handles everything and books tables automatically. It pays for itself in one day.",
        name: "Ahmet Y.",
        title: "Restaurant Owner",
    },
    {
        quote: "My clients love that they can book appointments at 2 AM. I wake up to a full calendar. Best investment for my salon.",
        name: "Elif K.",
        title: "Hair Salon Owner",
    },
    {
        quote: "Setup was incredibly easy. I forwarded my calls and it just worked. The Turkish accent is surprisingly natural.",
        name: "Mehmet S.",
        title: "Small Business Owner",
    },
    {
        quote: "It filters out spam calls and only notifies me about real customers. Saved me so much time and frustration.",
        name: "Canan T.",
        title: "Freelancer",
    },
    {
        quote: "I was skeptical about AI, but this feels very professional. My customers don't even realize they're talking to a bot sometimes.",
        name: "Burak O.",
        title: "Gym Owner",
    },
];

export default function Testimonials() {
    return (
        <section className="bg-background py-20 lg:py-32 overflow-hidden relative">
            <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
            <div className="container mx-auto px-4 mb-12 relative z-10">
                <FadeIn>
                    <div className="text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                            Trusted by <span className="text-primary">Smart Business Owners</span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                            Join hundreds of businesses saving time and making more money with AI.
                        </p>
                    </div>
                </FadeIn>
            </div>
            <div className="relative z-10">
                <FadeIn delay={0.2}>
                    <InfiniteMovingCards
                        items={testimonials}
                        direction="right"
                        speed="slow"
                    />
                </FadeIn>
            </div>
        </section>
    )
}
