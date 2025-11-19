import { Check, X } from "lucide-react";
import { Button } from "./ui/button";
import { FadeIn } from "./FadeIn";

export default function Pricing() {
    return (
        <section className="bg-black py-20 lg:py-32 relative overflow-hidden" id="pricing">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-black to-black" />
            <div className="container mx-auto px-4 relative z-10">
                <FadeIn>
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                            Simple, Transparent <span className="text-primary">Pricing</span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg text-neutral-400">
                            No hidden fees. No contracts. Just a better way to handle calls.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
                    {/* Human Receptionist */}
                    <FadeIn direction="right" delay={0.2}>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm h-full">
                            <h3 className="mb-2 text-xl font-bold text-white">Human Receptionist</h3>
                            <div className="mb-6 flex items-baseline gap-1">
                                <span className="text-3xl font-bold text-white">$3,000+</span>
                                <span className="text-neutral-400">/month</span>
                            </div>
                            <ul className="space-y-4 text-neutral-300">
                                <li className="flex items-center gap-3">
                                    <X className="h-5 w-5 text-red-500" />
                                    <span>Available 9-5 only</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <X className="h-5 w-5 text-red-500" />
                                    <span>Takes sick days & holidays</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <X className="h-5 w-5 text-red-500" />
                                    <span>Can only handle 1 call at a time</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <X className="h-5 w-5 text-red-500" />
                                    <span>Needs training & management</span>
                                </li>
                            </ul>
                        </div>
                    </FadeIn>

                    {/* AI Receptionist */}
                    <FadeIn direction="left" delay={0.4}>
                        <div className="relative rounded-2xl border border-primary/50 bg-primary/10 p-8 backdrop-blur-sm shadow-2xl shadow-primary/20 h-full">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-1 text-sm font-bold text-white shadow-lg">
                                BEST VALUE
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-white">AI Receptionist</h3>
                            <div className="mb-6 flex items-baseline gap-1">
                                <span className="text-3xl font-bold text-white">$99</span>
                                <span className="text-neutral-400">/month</span>
                            </div>
                            <ul className="space-y-4 text-white">
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-green-400" />
                                    <span>Available 24/7/365</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-green-400" />
                                    <span>Never sick, never late</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-green-400" />
                                    <span>Handles unlimited calls at once</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-green-400" />
                                    <span>Instant setup, no training needed</span>
                                </li>
                            </ul>
                            <Button className="mt-8 w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 text-lg shadow-lg shadow-primary/25">
                                Start Free Trial
                            </Button>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    )
}
