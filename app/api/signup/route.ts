import { NextResponse } from "next/server"
import { Resend } from "resend"
import { supabase } from "@/lib/supabase"
import { signupSchema } from "@/lib/validations"

const resend = new Resend(process.env.RESEND_API_KEY || "re_123")

export async function POST(request: Request) {
    try {
        const body = await request.json()

        // Validate input
        const result = signupSchema.safeParse(body)
        if (!result.success) {
            return NextResponse.json(
                { error: "Invalid input", details: result.error.flatten() },
                { status: 400 }
            )
        }

        const { email, businessName, businessType, phone, message, calculatedLostRevenue } = result.data

        // 1. Insert into Supabase
        const { error: dbError } = await supabase
            .from("waitlist")
            .insert({
                email,
                business_name: businessName,
                business_type: businessType,
                phone,
                message,
                calculated_lost_revenue: calculatedLostRevenue,
            })

        if (dbError) {
            // Handle duplicate email
            if (dbError.code === "23505") {
                return NextResponse.json(
                    { error: "You're already on the waitlist! Check your email." },
                    { status: 409 }
                )
            }
            console.error("Supabase error:", dbError)
            return NextResponse.json(
                { error: "Failed to save your information. Please try again." },
                { status: 500 }
            )
        }

        // 2. Send confirmation email via Resend
        try {
            await resend.emails.send({
                from: "AI Receptionist <onboarding@resend.dev>", // Update this with your verified domain
                to: email,
                subject: "✅ You're on the list! (Spot #47)",
                html: `
          <p>Hi there,</p>
          <p>You're officially on the waitlist for AI Receptionist!</p>
          <p>What happens next:</p>
          <ul>
            <li>We launch in 8 weeks</li>
            <li>First 100 customers get lifetime 30% discount</li>
            <li>You'll be in the first group to get access</li>
          </ul>
          <p>Quick question: What's the #1 thing you want our AI to handle?<br>
          (Reply to this email - I read every response)</p>
          <p>— hyperinyo<br>Founder, AI Receptionist</p>
        `,
            })
        } catch (emailError) {
            console.error("Resend error:", emailError)
            // Don't fail the request if email fails, just log it
        }

        return NextResponse.json({ success: true }, { status: 201 })
    } catch (error) {
        console.error("Unexpected error:", error)
        return NextResponse.json(
            { error: "An unexpected error occurred." },
            { status: 500 }
        )
    }
}
