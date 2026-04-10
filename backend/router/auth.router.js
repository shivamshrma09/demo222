import express from 'express'
import passport from 'passport'
import { register, login, logout, verifyEmail, forgotPassword, resetPassword, googleCallback, getMe } from '../controller/user.auth.controller.js'
import authMiddleware from '../middleware/auth.middleware.js'

const router = express.Router()

// Email/Password
router.post('/register', register)
router.post('/login', login)
router.post('/logout', logout)
router.get('/verify-email', verifyEmail)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password', resetPassword)

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }))
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: '/login' }), googleCallback)

// Protected
router.get('/me', authMiddleware, getMe)

export default router
