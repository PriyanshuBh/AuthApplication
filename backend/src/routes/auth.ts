import express, { type Router } from "express"
import bcrypt from "bcrypt"
import jwt ,{ Secret ,SignOptions }from "jsonwebtoken"
import { PrismaClient } from "@prisma/client"
import { config } from "../config/env"
import { authMiddleware } from "../middleware/auth"
import type { SignupRequest, LoginRequest, AuthResponse } from "../types"

const router: Router = express.Router()
const prisma = new PrismaClient()

// POST /auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { email, password, name, role } = req.body as SignupRequest

    // Validate input
    if (!email || !password || !name || !role) {
      return res.status(400).json({ success: false, message: "Missing required fields" } as AuthResponse)
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return res.status(409).json({ success: false, message: "Email already registered" } as AuthResponse)
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: role as "USER" | "ADMIN",
      },
    })

   
    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      config.jwtSecret as string,
      { expiresIn: '7d'},
    )

    res.status(201).json({
      success: true,
      message: "User created successfully",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    } as AuthResponse)
  } catch (error) {
    console.error("Signup error:", error)
    res.status(500).json({ success: false, message: "Internal server error" } as AuthResponse)
  }
})

// POST /auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body as LoginRequest

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required" } as AuthResponse)
    }

    // Find user
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" } as AuthResponse)
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: "Invalid email or password" } as AuthResponse)
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      config.jwtSecret as Secret,
      { expiresIn: '7d' },
    )

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    } as AuthResponse)
  } catch (error) {
    console.error("Login error:", error)
    res.status(500).json({ success: false, message: "Internal server error" } as AuthResponse)
  }
})

// GET /auth/me
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    })

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" } as AuthResponse)
    }

    res.json({
      success: true,
      message: "User fetched successfully",
      user,
    } as AuthResponse)
  } catch (error) {
    console.error("Get user error:", error)
    res.status(500).json({ success: false, message: "Internal server error" } as AuthResponse)
  }
})

export default router
