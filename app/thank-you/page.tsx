import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ThankYou() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
            <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 sm:p-12">
                <div className="mb-6 flex justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <CheckCircle2 className="h-10 w-10" />
                    </div>
                </div>

                <h1 className="mb-4 text-3xl font-bold text-gray-900">You're on the list!</h1>
                <p className="mb-8 text-gray-600">
                    Thanks for signing up. We've sent a confirmation email to your inbox.
                    We'll notify you as soon as we launch!
                </p>

                <Link href="/">
                    <Button variant="outline" className="w-full">
                        Back to Home
                    </Button>
                </Link>
            </div>
        </main>
    )
}
