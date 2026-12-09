import { describe, expect, it } from "vitest"

import { searchFormSchema } from "./search-form-schema"

describe("searchFormSchema", () => {
  it.each([
    ["empty", "", "URL is required"],
    ["whitespace only", "   ", "URL is required"],
    ["not a URL", "nope", "Invalid URL format"],
    ["ftp scheme", "ftp://x.com", "Invalid URL format"],
    ["missing slashes", "http:example.com", "Invalid URL format"],
    ["one slash", "https:/example.com", "Invalid URL format"],
  ])("rejects %s", (_, url, message) => {
    const result = searchFormSchema.safeParse({ url })

    expect(result.error?.issues[0].message).toBe(message)
  })

  it.each([
    ["leading spaces", "  https://example.com/", "https://example.com/"],
    ["trailing spaces", "https://example.com/  ", "https://example.com/"],
    ["http", "http://example.com/", "http://example.com/"],
    ["https", "https://skyfire.xyz/news", "https://skyfire.xyz/news"],
  ])("accepts %s", (_, url, expected) => {
    expect(searchFormSchema.parse({ url })).toEqual({ url: expected })
  })
})
