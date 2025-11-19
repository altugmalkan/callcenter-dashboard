import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards"

const testimonials = [
    {
        quote: "Since we installed the AI receptionist, we haven't missed a single reservation call. It paid for itself in the first week.",
        name: "Ahmet Yılmaz",
        title: "Owner, Lezzet Restaurant",
    },
    {
        quote: "I used to spend 2 hours a day on the phone answering the same questions. Now I can focus on my clients in the gym.",
        name: "Mehmet Demir",
        title: "Manager, FitLife Gym",
    },
    {
        quote: "Our clients love that they can book appointments at 2 AM. It's been a game changer for our salon.",
        name: "Ayşe Kaya",
        title: "Director, Glow Beauty Spa",
    },
    {
        quote: "The setup was incredibly easy. We were up and running in less than 10 minutes.",
        name: "Can Yıldız",
        title: "Owner, City Hotel",
    },
    {
        quote: "It sounds so natural, most customers don't even realize they're talking to an AI.",
        name: "Zeynep Çelik",
        title: "Manager, Bistro 52",
    },
]

export default function Testimonials() {
    return (
        <section className="bg-background py-20 lg:py-32 overflow-hidden relative">
            <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
            <div className="container mx-auto px-4 mb-12 relative z-10">
                <div className="text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                        Trusted by <span className="text-primary">Smart Business Owners</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Join hundreds of businesses saving time and making more money with AI.
                    </p>
                </div>
            </div>
            <div className="relative z-10">
                <InfiniteMovingCards
                    items={testimonials}
                    direction="right"
                    speed="slow"
                />
            </div>
        </section>
    )
}
