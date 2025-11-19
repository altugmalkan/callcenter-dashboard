import { Button } from "@/components/ui/button"
import { Spotlight } from "@/components/ui/spotlight"
import { Play } from "lucide-react"

export default function Hero() {
    return (
        <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-background antialiased bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />
            <div className="container relative z-10 mx-auto px-4 text-center">
                <div className="mx-auto max-w-4xl">
                    <h1 className="bg-opacity-50 bg-gradient-to-b from-white to-white/60 bg-clip-text text-center text-5xl font-bold text-transparent md:text-7xl tracking-tight">
                        Never Miss Another <br />
                        <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Customer Call Again</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                        The AI receptionist that answers every call, takes reservations, and answers questions 24/7. Stop losing revenue to missed calls.
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button size="xl" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-lg border border-white/20 no-underline group cursor-pointer relative shadow-2xl shadow-primary/20 rounded-full p-px text-xs font-semibold leading-6 text-white inline-block transition-all duration-300 hover:scale-105">
                            <span className="absolute inset-0 overflow-hidden rounded-full">
                                <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                            </span>
                            <div className="relative flex space-x-2 items-center z-10 rounded-full bg-black/50 py-3 px-8 ring-1 ring-white/10">
                                <span className="text-lg font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Get Early Access</span>
                            </div>
                            <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-primary/0 via-primary/90 to-primary/0 transition-opacity duration-500 group-hover:opacity-40" />
                        </Button>
                        <p className="text-sm text-muted-foreground">14-day free trial</p>
                    </div>

                    {/* Trust Badges */}
                    <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground font-medium">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 backdrop-blur-sm">
                            <svg className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            7-minute setup
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 backdrop-blur-sm">
                            <svg className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            No technical skills needed
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 backdrop-blur-sm">
                            <svg className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Works with any phone
                        </div>
                    </div>

                    {/* Audio Player Placeholder */}
                    <div className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md shadow-2xl shadow-primary/10 max-w-md mx-auto">
                        <div className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Listen to a demo call</div>
                        <div className="flex items-center gap-4">
                            <button className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:scale-105">
                                <Play className="h-5 w-5 ml-1 fill-current" />
                            </button>
                            <div className="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
                                <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
                            </div>
                            <span className="text-sm font-medium text-white/80">0:45</span>
                        </div>
                        <p className="mt-4 text-sm italic text-muted-foreground">"Hello! I'd like to make a reservation for Friday night..."</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
