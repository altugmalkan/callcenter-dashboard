"use client";

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid"
import { PhoneOff, Clock, UserX, Banknote, DollarSign } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"

export default function Problem() {
    const [missedCalls, setMissedCalls] = useState([5])
    const [orderValue, setOrderValue] = useState(500)

    const weeklyLost = missedCalls[0] * orderValue
    const monthlyLost = weeklyLost * 4
    const yearlyLost = monthlyLost * 12

    const items = [
        {
            title: "Missed Reservations",
            description: "Customers call, get no answer, and immediately call your competitor.",
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/5" />,
            icon: <PhoneOff className="h-4 w-4 text-accent" />,
        },
        {
            title: "Wasted Time",
            description: "Answering 'What time do you close?' 20 times a day kills your productivity.",
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 border border-white/5" />,
            icon: <Clock className="h-4 w-4 text-primary" />,
        },
        {
            title: "Staff Distraction",
            description: "Your staff should focus on customers in the store, not the ringing phone.",
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-accent/20 to-secondary/20 border border-white/5" />,
            icon: <UserX className="h-4 w-4 text-secondary" />,
        },
        {
            title: "Lost Revenue",
            description: "Every missed call is a potential sale that walked away.",
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/5" />,
            icon: <DollarSign className="h-4 w-4 text-success" />,
        },
    ]

    return (
        <section className="bg-background py-20 lg:py-32 relative overflow-hidden" id="features">
            <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
            <div className="container mx-auto px-4">
                <FadeIn>
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                            Missed Calls = <span className="text-accent">Lost Revenue</span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                            Every time the phone rings and goes to voicemail, a potential customer calls your competitor.
                        </p>
                    </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <BentoGrid className="mx-auto max-w-4xl mb-24">
                        {items.map((item, i) => (
                            <BentoGridItem
                                key={i}
                                title={item.title}
                                description={item.description}
                                header={item.header}
                                icon={item.icon}
                                className={i === 3 || i === 6 ? "md:col-span-2" : ""}
                            />
                        ))}
                    </BentoGrid>
                </FadeIn>

                {/* Calculator Section */}
                <div className="mx-auto max-w-3xl rounded-2xl bg-card/50 backdrop-blur-sm p-8 shadow-2xl ring-1 ring-white/10 border border-white/5">
                    <h3 className="mb-8 text-center text-2xl font-bold text-foreground">
                        Lost Revenue Calculator
                    </h3>

                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <Label className="text-muted-foreground">Missed calls per week</Label>
                                    <span className="font-bold text-primary">{missedCalls[0]}</span>
                                </div>
                                <Slider
                                    value={missedCalls}
                                    onValueChange={setMissedCalls}
                                    max={50}
                                    step={1}
                                    className="py-4"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="orderValue" className="text-muted-foreground">Average Order Value (₺)</Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-muted-foreground">₺</span>
                                    <Input
                                        id="orderValue"
                                        type="number"
                                        value={orderValue}
                                        onChange={(e) => setOrderValue(Number(e.target.value))}
                                        className="pl-8 bg-white/5 border-white/10 text-foreground focus:border-primary"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center rounded-xl bg-white/5 p-6 text-center border border-white/5">
                            <p className="text-sm text-muted-foreground">You are losing approximately</p>
                            <p className="my-2 text-4xl font-bold text-accent">
                                ₺{monthlyLost.toLocaleString()}
                            </p>
                            <p className="text-sm text-muted-foreground">per month</p>
                            <div className="mt-4 text-xs text-muted-foreground">
                                That's <span className="text-foreground font-bold">₺{yearlyLost.toLocaleString()}</span> per year!
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20">
                            Stop Losing Money
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
