import { Button } from "@/components/ui/button"
import { Phone, Calendar, MessageSquare, ShieldCheck } from "lucide-react"

export default function Solution() {
    return (
        <section className="bg-background py-20 lg:py-32 relative">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                        Meet Your New <span className="text-primary">AI Receptionist</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        It sounds human, works 24/7, and never takes a sick day.
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    {/* Video Placeholder */}
                    <div className="relative aspect-video overflow-hidden rounded-2xl bg-card border border-white/10 shadow-2xl shadow-primary/5 group">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50 group-hover:opacity-70 transition-opacity" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center text-foreground z-10">
                                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto mb-4 border border-white/20 group-hover:scale-110 transition-transform">
                                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                                </div>
                                <p className="text-lg font-medium">Watch Demo</p>
                            </div>
                        </div>
                    </div>

                    {/* Benefits */}
                    <div className="space-y-8">
                        <div className="flex gap-4 group">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <Phone className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-foreground">Answers Every Call Instantly</h3>
                                <p className="text-muted-foreground">
                                    No more busy signals or voicemail. Your AI receptionist handles multiple calls simultaneously.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-4 group">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary border border-secondary/20 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                <Calendar className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-bold text-foreground">Takes Reservations & Appointments</h3>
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
                    </div>
                </div>
            </div>
        </section>
    )
}
