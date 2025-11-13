import express, { type Express } from "express"
import cors from "cors"
import helmet from "helmet"
import { config } from "./config/env"
import authRoutes from "./routes/auth"
import itemRoutes from "./routes/items"

const app: Express = express()

// Middleware
app.use(helmet()) // Security headers
app.use(cors({ origin: config.corsOrigin }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// Routes
app.use("/auth", authRoutes)
app.use("/items", itemRoutes)

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  })
})

// Start server
app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`)
})
