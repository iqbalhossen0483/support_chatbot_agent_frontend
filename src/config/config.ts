export const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/v1",
  wsUrl: process.env.NEXT_PUBLIC_WS_URL || "http://localhost:8080",
  testWebsiteId: process.env.NEXT_PUBLIC_TEST_WEBSITE_ID || "test-website-id",
  testApiKey: process.env.NEXT_PUBLIC_TEST_API_KEY || "test-api-key",
} as const;
