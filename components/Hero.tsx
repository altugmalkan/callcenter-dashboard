"use client";

import { Button } from "@/components/ui/button"
import { Spotlight } from "@/components/ui/spotlight"
import { Play, Phone } from "lucide-react"
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-background antialiased bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />
            <div className="container relative z-10 mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto max-w-4xl"
                >
                    <h1 className="bg-opacity-50 bg-gradient-to-b from-white to-white/60 bg-clip-text text-center text-5xl font-bold text-transparent md:text-7xl tracking-tight">
                        Never Miss Another <br />
                        <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Customer Call Again</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                        The AI receptionist that answers every call, takes reservations, and answers questions 24/7. Stop losing revenue to missed calls.
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    </div>
                    <div className="mt-20 relative mx-auto max-w-5xl">
                        {/* Audio Player UI Placeholder - Made to look like a sleek dashboard component */}
                        <div className="relative rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl p-8 shadow-2xl shadow-primary/10 overflow-hidden group hover:border-primary/30 transition-colors duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Floating elements for "alive" feel */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl"
                            />
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-secondary/20 blur-3xl"
                            />

                            <div className="flex items-center justify-between gap-4 relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary ring-1 ring-primary/50">
                                        <Phone className="h-6 w-6 animate-[wiggle_1s_ease-in-out_infinite]" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-medium text-muted-foreground">Incoming Call</p>
                                        <p className="text-lg font-bold text-white">Potential Customer</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex space-x-1">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <motion.div
                                                key={i}
                                                animate={{ height: [10, 24, 10] }}
                                                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                                                className="h-6 w-1 rounded-full bg-primary"
                                            />
                                        ))}
                                    </div>
                                    <div className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-500 border border-green-500/30">
                                        AI Answering...
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
