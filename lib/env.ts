// Environment variable definitions and validation
export const env = {
  APP_URL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "https://pufokhylcmvnfkmsywcl.supabase.co",
  SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  AI_PROVIDER: process.env.AI_PROVIDER || "mock",
  AI_API_KEY: process.env.AI_PROVIDER_API_KEY || "",
  AI_MODEL: process.env.AI_MODEL || "gemini-2.0-flash",
  AI_TIMEOUT_MS: Number(process.env.AI_TIMEOUT_MS) || 30000,
  AI_MAX_INPUT_LENGTH: Number(process.env.AI_MAX_INPUT_LENGTH) || 4000,
};
