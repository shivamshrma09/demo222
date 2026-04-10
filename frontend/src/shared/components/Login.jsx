import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Login failed')
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = () => {
    window.location.href = `${API}/auth/google`
  }

  return (
    <div className="min-h-screen flex items-center  justify-center  px-4">
      <div className="w-full max-w-md bg-white border border-neutral-200 p-8">
        <div className="flex items-center gap-2 justify-center mb-6">
          <img src="/logo.svg" alt="logo" className="h-10" />
          <span className="text-[#0E9384] font-semibold text-2xl">Blogy</span>
        </div>

        <h2 className="text-xl font-semibold mb-6 text-center">Sign In</h2>

        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="border border-neutral-300 px-4 py-2 text-sm outline-none focus:border-[#0E9384]"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="border border-neutral-300 px-4 py-2 text-sm outline-none focus:border-[#0E9384]"
          />
          <div className="text-right">
            <Link to="/forgot-password" className="text-xs text-[#0E9384] hover:underline">Forgot password?</Link>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-[#0E9384] text-white py-2 font-semibold hover:bg-[#0c7a6d] transition disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-neutral-200" />
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-neutral-200" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full border border-neutral-300 py-2 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition"
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="google" className="h-4 w-4" />
          Continue with Google
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#0E9384] font-semibold hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}
