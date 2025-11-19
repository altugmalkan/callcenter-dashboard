import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

export default function Pricing() {
    return (
        <section className="bg-black py-20 lg:py-32 relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
            <div className="container mx-auto px-4 relative z-10">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                        Cheaper Than a <span className="text-primary">Human Receptionist</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        And it never complains, never sleeps, and never quits.
                    </p>
                </div>

                <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm shadow-2xl shadow-primary/10">
                    <div className="grid grid-cols-3 bg-white/5 p-6 text-center text-sm font-bold text-foreground sm:text-base border-b border-white/10">
                        <div className="text-left">Feature</div>
                        <div className="text-muted-foreground">Human Receptionist</div>
                        <div className="text-primary">AI Receptionist</div>
                    </div>

                    <div className="divide-y divide-white/5">
                        <div className="grid grid-cols-3 p-6 text-center text-sm sm:text-base hover:bg-white/5 transition-colors">
                            <div className="text-left font-medium text-foreground">Monthly Cost</div>
                            <div className="text-muted-foreground">₺25,000+</div>
                            <div className="font-bold text-success">₺2,500</div>
                        </div>
                        <div className="grid grid-cols-3 p-6 text-center text-sm sm:text-base hover:bg-white/5 transition-colors">
                            <div className="text-left font-medium text-foreground">Availability</div>
                            <div className="text-muted-foreground">8-10 hours/day</div>
                            <div className="font-bold text-success">24/7/365</div>
                        </div>
                        <div className="grid grid-cols-3 p-6 text-center text-sm sm:text-base hover:bg-white/5 transition-colors">
                            <div className="text-left font-medium text-foreground">Simultaneous Calls</div>
                            <div className="text-muted-foreground text-red-500"><X className="mx-auto h-5 w-5" /></div>
                            <div className="font-bold text-success"><Check className="mx-auto h-5 w-5" /></div>
                        </div>
                        <div className="grid grid-cols-3 p-6 text-center text-sm sm:text-base hover:bg-white/5 transition-colors">
                            <div className="text-left font-medium text-foreground">Sick Days</div>
                            <div className="text-muted-foreground">Yes</div>
                            <div className="font-bold text-success">Never</div>
                        </div>
                        <div className="grid grid-cols-3 p-6 text-center text-sm sm:text-base hover:bg-white/5 transition-colors">
                            <div className="text-left font-medium text-foreground">Training Time</div>
                            <div className="text-muted-foreground">2-4 weeks</div>
                            <div className="font-bold text-success">7 minutes</div>
                        </div>
                    </div>

                    <div className="bg-white/5 p-8 text-center border-t border-white/10">
                        <div className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">Limited Time Offer</div>
                        <div className="mb-6 flex items-center justify-center gap-2">
                            <span className="text-3xl font-bold text-foreground">₺2,500</span>
                            <span className="text-lg text-muted-foreground line-through">₺3,500</span>
                            <span className="text-lg text-muted-foreground">/month</span>
                        </div>
                        <p className="mb-8 text-sm text-muted-foreground">
                            Lifetime price locked for the first 100 customers. <br />
                            <span className="font-bold text-accent">Only 47 spots left!</span>
                        </p>
                        <Button size="xl" className="w-full sm:w-auto font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary-hover text-white">
                            Lock In This Price
                        </Button>
                        <p className="mt-4 text-xs text-muted-foreground">14-day free trial • Cancel anytime • No credit card required</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
