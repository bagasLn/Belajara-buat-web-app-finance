export const ENVIRONMENT = {
  // supabaseUrl: process.env.SUPABASE_URL,
  // supabaseKey: process.env.PUBLISHABLE_KEY,
  // supabasePAT: process.env.SUPABASE_PAT,
  // googleGenAIKey: process.env.GOOGLE_GEN_AI_API_KEY,

  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL,
  supabaseKey:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY,
  supabasePAT: process.env.SUPABASE_PAT,
  googleGenAIKey: process.env.GOOGLE_GEN_AI_API_KEY,
};
