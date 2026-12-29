// Fake data layer fallback when DATABASE_URL is not set
// Real implementation uses: const sql = neon(process.env.DATABASE_URL)
// export const db = drizzle(sql, { schema })

// For now, just re-export from the data layer so screens still work
export * from "@/lib/data/api"
