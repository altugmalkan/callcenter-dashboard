import { z } from "zod"

export const signupSchema = z.object({
    email: z.string().email({ message: "Please enter a valid email address." }),
    businessName: z.string().min(2, { message: "Business name must be at least 2 characters." }),
    businessType: z.enum(["restaurant", "gym", "salon", "hotel", "other"]),
    phone: z.string().optional().refine((val) => {
        if (!val) return true;
        // Basic Turkish phone validation +90... or 05...
        return /^(\+90|0)?5\d{9}$/.test(val.replace(/\s/g, ''));
    }, { message: "Please enter a valid Turkish phone number." }),
    message: z.string().optional(),
    calculatedLostRevenue: z.number().optional(),
})

export type SignupFormValues = z.infer<typeof signupSchema>
