import jwt from 'jsonwebtoken'
import prisma from '../db/prisma.js'

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token
    if (!token) return res.status(401).json({ message: 'Unauthorized' })

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await prisma.user.findUnique({ where: { id: decoded.id }, select: { id: true, name: true, email: true, avatar: true, role: true } })
    if (!user) return res.status(401).json({ message: 'Unauthorized' })

    req.user = user
    next()
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' })
  }
}

export default authMiddleware
