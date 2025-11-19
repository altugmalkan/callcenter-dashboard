import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeIn } from "./FadeIn";

export default function FAQ() {
    return (
        <section className="bg-background py-20 lg:py-32 relative">
            <div className="container mx-auto px-4">
                <FadeIn>
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
                            Frequently Asked <span className="text-primary">Questions</span>
                        </h2>
                    </div>
                </FadeIn>

                <div className="mx-auto max-w-3xl">
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        <FadeIn delay={0.2}>
                            <AccordionItem value="item-1" className="border border-white/10 bg-card/50 px-6 rounded-xl hover:bg-card/80 transition-colors">
                                <AccordionTrigger className="text-foreground hover:no-underline hover:text-primary transition-colors">Does it speak Turkish?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    Yes! Our AI is fluent in Turkish and English. It understands local accents and slang, ensuring a natural conversation with your customers.
                                </AccordionContent>
                            </AccordionItem>
                        </FadeIn>
                        <FadeIn delay={0.3}>
                            <AccordionItem value="item-2" className="border border-white/10 bg-card/50 px-6 rounded-xl hover:bg-card/80 transition-colors">
                                <AccordionTrigger className="text-foreground hover:no-underline hover:text-primary transition-colors">How do I set it up?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    It takes about 7 minutes. You create an account, upload your business info (menu, prices, hours), and we give you a phone number to forward calls to. That's it.
                                </AccordionContent>
                            </AccordionItem>
                        </FadeIn>
                        <FadeIn delay={0.4}>
                            <AccordionItem value="item-3" className="border border-white/10 bg-card/50 px-6 rounded-xl hover:bg-card/80 transition-colors">
                                <AccordionTrigger className="text-foreground hover:no-underline hover:text-primary transition-colors">Can I keep my current phone number?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    Yes. You simply set up "Call Forwarding" on your existing line to forward missed calls (or all calls) to the AI number we provide.
                                </AccordionContent>
                            </AccordionItem>
                        </FadeIn>
                        <FadeIn delay={0.5}>
                            <AccordionItem value="item-4" className="border border-white/10 bg-card/50 px-6 rounded-xl hover:bg-card/80 transition-colors">
                                <AccordionTrigger className="text-foreground hover:no-underline hover:text-primary transition-colors">What happens if the AI doesn't know the answer?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    If the AI encounters a question it can't answer based on the information you provided, it can take a message or forward the call to your personal cell phone.
                                </AccordionContent>
                            </AccordionItem>
                        </FadeIn>
                        <FadeIn delay={0.6}>
                            <AccordionItem value="item-5" className="border border-white/10 bg-card/50 px-6 rounded-xl hover:bg-card/80 transition-colors">
                                <AccordionTrigger className="text-foreground hover:no-underline hover:text-primary transition-colors">Is there a contract?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    No. You can cancel anytime. We offer a 14-day free trial so you can test it risk-free.
                                </AccordionContent>
                            </AccordionItem>
                        </FadeIn>
                        <FadeIn delay={0.7}>
                            <AccordionItem value="item-6" className="border border-white/10 bg-card/50 px-6 rounded-xl hover:bg-card/80 transition-colors">
                                <AccordionTrigger className="text-foreground hover:no-underline hover:text-primary transition-colors">How does the reservation system work?</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    The AI can integrate with popular booking platforms or simply send you an email/SMS with the reservation details for you to confirm.
                                </AccordionContent>
                            </AccordionItem>
                        </FadeIn>
                    </Accordion>
                </div>
            </div>
        </section>
    )
}
