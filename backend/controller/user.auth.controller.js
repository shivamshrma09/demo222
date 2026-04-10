import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import prisma from '../db/prisma.js'
import redis from '../db/redis.js'
import { sendVerificationEmail, sendPasswordResetEmail } from '../services/email.service.js'

const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })

const setTokenCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
}

// Register
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' })

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) return res.status(400).json({ message: 'Email already registered' })

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { name, email, password: hashedPassword } })

    const verifyToken = crypto.randomBytes(32).toString('hex')
    await redis.setex(`verify:${verifyToken}`, 3600, user.id)
    await sendVerificationEmail(email, verifyToken)

    res.status(201).json({ message: 'Registered successfully. Please verify your email.' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Verify Email
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query
    const userId = await redis.get(`verify:${token}`)
    if (!userId) return res.status(400).json({ message: 'Invalid or expired token' })

    await prisma.user.update({ where: { id: userId }, data: { isVerified: true } })
    await redis.del(`verify:${token}`)

    res.json({ message: 'Email verified successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user || !user.password) return res.status(400).json({ message: 'Invalid credentials' })
    if (!user.isVerified) return res.status(403).json({ message: 'Please verify your email first' })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' })

    const token = generateToken(user.id)
    setTokenCookie(res, token)

    res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar } })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Google Callback
export const googleCallback = async (req, res) => {
  try {
    const token = generateToken(req.user.id)
    setTokenCookie(res, token)
    res.redirect(`${process.env.CLIENT_URL}/`)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Logout
export const logout = (req, res) => {
  res.clearCookie('token')
  res.json({ message: 'Logged out successfully' })
}

// Forgot Password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return res.status(404).json({ message: 'User not found' })

    const resetToken = crypto.randomBytes(32).toString('hex')
    await redis.setex(`reset:${resetToken}`, 3600, user.id)
    await sendPasswordResetEmail(email, resetToken)

    res.json({ message: 'Password reset email sent' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Reset Password
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body
    const userId = await redis.get(`reset:${token}`)
    if (!userId) return res.status(400).json({ message: 'Invalid or expired token' })

    const hashedPassword = await bcrypt.hash(password, 10)
    await prisma.user.update({ where: { id: userId }, data: { password: hashedPassword } })
    await redis.del(`reset:${token}`)

    res.json({ message: 'Password reset successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// Get current user
export const getMe = async (req, res) => {
  res.json({ user: req.user })
}
