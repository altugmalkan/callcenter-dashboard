"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { signupSchema, type SignupFormValues } from "@/lib/validations"

export default function SignupForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [serverError, setServerError] = useState<string | null>(null)
    const router = useRouter()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignupFormValues>({
        resolver: zodResolver(signupSchema),
    })

    const onSubmit = async (data: SignupFormValues) => {
        setIsSubmitting(true)
        setServerError(null)

        try {
            const response = await fetch("/api/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Something went wrong")
            }

            // Success
            router.push("/thank-you")
        } catch (error) {
            if (error instanceof Error) {
                setServerError(error.message)
            } else {
                setServerError("An unexpected error occurred. Please try again.")
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className="bg-background py-20 lg:py-32 relative overflow-hidden" id="signup">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/20 via-background to-background pointer-events-none" />
            <div className="container mx-auto px-4 relative z-10">
                <div className="mx-auto max-w-2xl rounded-2xl bg-card/50 backdrop-blur-md p-8 shadow-2xl shadow-primary/10 ring-1 ring-white/10 sm:p-12 border border-white/10">
                    <div className="mb-8 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground">
                            Get Early Access & <span className="text-primary">Save 30%</span>
                        </h2>
                        <p className="text-muted-foreground">
                            Join the waitlist today. First 100 customers get the lifetime discount.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-muted-foreground">Email Address <span className="text-red-500">*</span></Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@company.com"
                                {...register("email")}
                                className={`bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            />
                            {errors.email && (
                                <p className="text-sm text-red-500">{errors.email.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="businessName" className="text-muted-foreground">Business Name <span className="text-red-500">*</span></Label>
                            <Input
                                id="businessName"
                                placeholder="My Awesome Business"
                                {...register("businessName")}
                                className={`bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary ${errors.businessName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            />
                            {errors.businessName && (
                                <p className="text-sm text-red-500">{errors.businessName.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="businessType" className="text-muted-foreground">Business Type <span className="text-red-500">*</span></Label>
                            <select
                                id="businessType"
                                {...register("businessType")}
                                className={`flex h-10 w-full rounded-md border bg-white/5 px-3 py-2 text-sm ring-offset-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.businessType ? "border-red-500 focus-visible:ring-red-500" : "border-white/10"
                                    }`}
                            >
                                <option value="" disabled className="bg-neutral-900 text-muted-foreground">Select your business type</option>
                                <option value="restaurant" className="bg-neutral-900">Restaurant / Cafe</option>
                                <option value="gym" className="bg-neutral-900">Gym / Fitness Center</option>
                                <option value="salon" className="bg-neutral-900">Salon / Barber / Spa</option>
                                <option value="hotel" className="bg-neutral-900">Hotel / Airbnb</option>
                                <option value="other" className="bg-neutral-900">Other</option>
                            </select>
                            {errors.businessType && (
                                <p className="text-sm text-red-500">{errors.businessType.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-muted-foreground">Phone Number (Optional)</Label>
                            <Input
                                id="phone"
                                type="tel"
                                placeholder="0555 123 45 67"
                                {...register("phone")}
                                className={`bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary ${errors.phone ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            />
                            {errors.phone && (
                                <p className="text-sm text-red-500">{errors.phone.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="message" className="text-muted-foreground">What's your biggest phone frustration? (Optional)</Label>
                            <Textarea
                                id="message"
                                placeholder="e.g. I miss calls during lunch rush..."
                                {...register("message")}
                                className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary min-h-[100px]"
                            />
                        </div>

                        {serverError && (
                            <div className="rounded-md bg-red-900/20 p-4 text-sm text-red-400 border border-red-900/50">
                                {serverError}
                            </div>
                        )}

                        <Button type="submit" size="xl" className="w-full font-bold shadow-lg shadow-primary/20 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                "🚀 Get Early Access"
                            )}
                        </Button>

                        <p className="text-center text-xs text-muted-foreground">
                            We'll never spam you. Unsubscribe anytime.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    )
}
