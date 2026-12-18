import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  phone: z
    .string()
    .trim()
    .min(10, { message: "Please enter a valid phone number." }),
  interestedIn: z.string().min(1, { message: "Please select a villa type." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export type contactFormValues = z.infer<typeof contactSchema>;
