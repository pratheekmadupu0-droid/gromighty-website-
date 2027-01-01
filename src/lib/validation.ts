import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your business or organisation name.")
    .max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(25),
  industry: z.string().trim().min(2, "Please select an industry."),
  services: z
    .array(z.string().trim().min(1))
    .min(1, "Please select at least one service."),
  projectScope: z.string().trim().min(2, "Please select an estimated scope."),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project.")
    .max(3000),
  requestConsultation: z.boolean().optional().default(false),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
