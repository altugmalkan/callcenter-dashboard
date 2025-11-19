import { Button } from "@/components/ui/button"
import { Settings, PhoneCall, TrendingUp } from "lucide-react"

export default function HowItWorks() {
    return (
        <section className="bg-background py-16 lg:py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                        Up and Running in <span className="text-primary">7 Minutes</span>
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        No technical skills required. If you can use WhatsApp, you can set this up.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* Step 1 */}
                    <div className="relative flex flex-col items-center text-center group">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-lg shadow-primary/20 border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                            <Settings className="h-8 w-8" />
                        </div>
                        <div className="absolute right-0 top-8 hidden h-0.5 w-1/2 bg-gradient-to-r from-primary/50 to-transparent md:block lg:w-2/3"></div>
                        <h3 className="mb-2 text-xl font-bold text-foreground">1. Customize Your AI</h3>
                        <p className="text-muted-foreground">
                            Tell us your business name, opening hours, and upload your menu or price list.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex flex-col items-center text-center group">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 text-secondary shadow-lg shadow-secondary/20 border border-secondary/20 group-hover:scale-110 transition-transform duration-300">
                            <PhoneCall className="h-8 w-8" />
                        </div>
                        <div className="absolute right-0 top-8 hidden h-0.5 w-1/2 bg-gradient-to-r from-secondary/50 to-transparent md:block lg:w-2/3"></div>
                        <h3 className="mb-2 text-xl font-bold text-foreground">2. Forward Your Calls</h3>
                        <p className="text-muted-foreground">
                            We give you a dedicated phone number. Simply forward your missed calls to it.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex flex-col items-center text-center group">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent shadow-lg shadow-accent/20 border border-accent/20 group-hover:scale-110 transition-transform duration-300">
                            <TrendingUp className="h-8 w-8" />
                        </div>
                        <h3 className="mb-2 text-xl font-bold text-foreground">3. Watch Revenue Grow</h3>
                        <p className="text-muted-foreground">
                            Your AI starts answering calls immediately. You get a notification for every booking.
                        </p>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <Button size="lg" className="font-bold bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg shadow-primary/25">
                        Start Your 7-Minute Setup
                    </Button>
                </div>
            </div>
        </section>
    )
}
