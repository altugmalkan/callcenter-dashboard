import { ArrowRight, Phone, Settings, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { FadeIn } from "./FadeIn";

const steps = [
    {
        title: "Sign Up",
        description: "Create your account in 30 seconds. No credit card required for trial.",
        icon: <Settings className="h-6 w-6 text-white" />,
        bg: "bg-primary"
    },
    {
        title: "Forward Calls",
        description: "We give you a number. You set up call forwarding on your phone.",
        icon: <Phone className="h-6 w-6 text-white" />,
        bg: "bg-secondary"
    },
    {
        title: "Relax & Profit",
        description: "Our AI answers every call, books appointments, and sends you summaries.",
        icon: <Sparkles className="h-6 w-6 text-white" />,
        bg: "bg-accent"
    }
];

export default function HowItWorks() {
    return (
        <section className="bg-background py-20 lg:py-32 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
            <div className="container mx-auto px-4">
                <FadeIn>
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                            Up and Running in <span className="text-primary">Minutes</span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                            You don't need to be tech-savvy. If you can forward a call, you can use our AI.
                        </p>
                    </div>
                </FadeIn>

                <div className="relative grid gap-8 md:grid-cols-3">
                    {/* Connecting Line (Desktop) */}
                    <div className="absolute top-12 left-0 hidden w-full md:block">
                        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent border-t border-dashed border-white/20" />
                    </div>

                    {steps.map((step, index) => (
                        <FadeIn key={index} delay={index * 0.2}>
                            <div className="relative flex flex-col items-center text-center group">
                                <div className={`mb-6 flex h-24 w-24 items-center justify-center rounded-2xl ${step.bg} shadow-lg shadow-primary/20 ring-4 ring-background z-10 transition-transform group-hover:scale-110 duration-300`}>
                                    {step.icon}
                                </div>
                                <h3 className="mb-2 text-xl font-bold text-foreground">{step.title}</h3>
                                <p className="text-muted-foreground">{step.description}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={0.6}>
                    <div className="mt-16 text-center">
                        <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold px-8 py-6 rounded-full shadow-lg shadow-primary/25 transition-all hover:scale-105">
                            Start Your 14-Day Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
