import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export const sendVerificationEmail = async (email, token) => {
  const url = `${process.env.CLIENT_URL}/verify-email?token=${token}`
  await transporter.sendMail({
    from: `"Blogy News" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Verify your email - Blogy',
    html: `<p>Click the link below to verify your email:</p><a href="${url}">${url}</a>`,
  })
}

export const sendPasswordResetEmail = async (email, token) => {
  const url = `${process.env.CLIENT_URL}/reset-password?token=${token}`
  await transporter.sendMail({
    from: `"Blogy News" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Reset your password - Blogy',
    html: `<p>Click the link below to reset your password:</p><a href="${url}">${url}</a>`,
  })
}
