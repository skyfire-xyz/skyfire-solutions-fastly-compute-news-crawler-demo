import { z } from "zod"

export const searchFormSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "URL is required")
    .regex(/^https?:\/\//, "Invalid URL format")
    .pipe(z.url({ protocol: /^https?$/, error: "Invalid URL format" })),
})

export type SearchFormValues = z.infer<typeof searchFormSchema>
