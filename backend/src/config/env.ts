import dotenv from "dotenv"

dotenv.config()

// 1. Define an explicit interface for the configuration object
interface AppConfig {
    nodeEnv: string
    port: number
    databaseUrl: string
    jwtSecret: string
    jwtExpiration: string
    corsOrigin: string
}

// 2. Use the interface when defining the config object
// The compiler will now know that jwtSecret and jwtExpiration are strings.
export const config: AppConfig = {
    nodeEnv: process.env.NODE_ENV || "development",
    port: Number.parseInt(process.env.PORT || "5000", 10),
    // We assert this is a string here, but the runtime check below is better.
    databaseUrl: process.env.DATABASE_URL as string, 
    jwtSecret: process.env.JWT_SECRET || "your-secret-key-change-in-production",
    jwtExpiration: process.env.JWT_EXPIRATION || "7d",
    corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
}

// 3. Keep the robust runtime validation
const requiredEnvVars = ["DATABASE_URL", "JWT_SECRET"]
// We check against the raw process.env for simplicity in the validation step
const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar])

if (missingEnvVars.length > 0) {
    console.error(`Missing required environment variables: ${missingEnvVars.join(", ")}`)
    process.exit(1)
}