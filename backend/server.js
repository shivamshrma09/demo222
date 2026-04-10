import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import cors from 'cors'
import cookieParser from 'cookie-parser'
import prisma from './db/prisma.js'
import authRouter from './router/auth.router.js'
import './services/passport.js'

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
  origin: process.env.CLIENT_URL,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}))
app.use(cookieParser())

// Routes
app.use('/api/auth', authRouter)

app.get('/', (req, res) => res.json({ success: true, message: 'Blogy News API' }))

const port = process.env.PORT || 5000

const start = async () => {
  try {
    await prisma.$connect()
    console.log('PostgreSQL connected via Prisma')
    app.listen(port, () => console.log(`Server running on port ${port}`))
  } catch (err) {
    console.error('DB connection error:', err)
    process.exit(1)
  }
}

start()
