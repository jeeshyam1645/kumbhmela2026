import { z } from "zod";

export const enquirySchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    mobile: z.string().trim().min(10).max(20),
    email: z.string().trim().email().max(200).optional().or(z.literal("")),
    message: z.string().trim().max(2000).optional().or(z.literal("")),
    tentType: z.string().trim().min(1).max(80),
    checkIn: z.string().trim().max(20).optional().or(z.literal("")),
    checkOut: z.string().trim().max(20).optional().or(z.literal("")),
    guests: z.coerce.number().int().min(1).max(50).optional(),
    company: z.string().max(200).optional(),
    turnstileToken: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.checkIn && data.checkOut && data.checkOut <= data.checkIn) {
      ctx.addIssue({ code: "custom", message: "Check-out must be after check-in", path: ["checkOut"] });
    }
  });
