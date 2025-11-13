import express, { type Router } from "express"
import { PrismaClient } from "@prisma/client"
import { authMiddleware, adminMiddleware } from "../middleware/auth"

const router: Router = express.Router()
const prisma = new PrismaClient()

// GET /items - Get all items for the user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const items = await prisma.item.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: "desc" },
    })

    res.json({ success: true, items })
  } catch (error) {
    console.error("Get items error:", error)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

// POST /items - Create a new item
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description } = req.body

    if (!title) {
      return res.status(400).json({ success: false, message: "Title is required" })
    }

    const item = await prisma.item.create({
      data: {
        title,
        description: description || null,
        userId: req.user!.id,
      },
    })

    res.status(201).json({ success: true, item })
  } catch (error) {
    console.error("Create item error:", error)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

// PUT /items/:id - Update an item
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params
    const { title, description } = req.body

    const item = await prisma.item.findUnique({ where: { id } })
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" })
    }

    // Check if user owns the item
    if (item.userId !== req.user!.id) {
      return res.status(403).json({ success: false, message: "Unauthorized" })
    }

    const updatedItem = await prisma.item.update({
      where: { id },
      data: {
        title: title || item.title,
        description: description !== undefined ? description : item.description,
      },
    })

    res.json({ success: true, item: updatedItem })
  } catch (error) {
    console.error("Update item error:", error)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

// DELETE /items/:id - Delete an item
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params

    const item = await prisma.item.findUnique({ where: { id } })
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" })
    }

    // Check if user owns the item
    if (item.userId !== req.user!.id) {
      return res.status(403).json({ success: false, message: "Unauthorized" })
    }

    await prisma.item.delete({ where: { id } })

    res.json({ success: true, message: "Item deleted successfully" })
  } catch (error) {
    console.error("Delete item error:", error)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

// ADMIN: GET /items/admin/all - Get all items (admin only)
router.get("/admin/all", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const items = await prisma.item.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    res.json({ success: true, items })
  } catch (error) {
    console.error("Get all items error:", error)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

export default router
