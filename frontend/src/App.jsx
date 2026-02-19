import { useEffect, useState } from 'react'
import './App.css'

const USERS_KEY = 'users'
const CURRENT_USER_KEY = 'current_user'

function readStoredUsers() {
  const savedUsers = localStorage.getItem(USERS_KEY)
  if (!savedUsers) {
    return []
  }

  try {
    return JSON.parse(savedUsers)
  } catch {
    return []
  }
}

function readStoredCurrentUser() {
  const savedCurrentUser = localStorage.getItem(CURRENT_USER_KEY)
  if (!savedCurrentUser) {
    return null
  }

  try {
    return JSON.parse(savedCurrentUser)
  } catch {
    return null
  }
}

function LoginPage({ onSubmit }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({ email, password })
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Login</h2>

      <label htmlFor="login-email">Email</label>
      <input
        id="login-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <label htmlFor="login-password">Password</label>
      <input
        id="login-password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
      />

      <button type="submit">Sign in</button>
    </form>
  )
}

function RegisterPage({ onSubmit }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({ name, email, password })
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Register</h2>

      <label htmlFor="register-name">Full name</label>
      <input
        id="register-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label htmlFor="register-email">Email</label>
      <input
        id="register-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <label htmlFor="register-password">Password</label>
      <input
        id="register-password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
      />

      <button type="submit">Create account</button>
    </form>
  )
}

function LogoutPage({ currentUser, onLogout }) {
  return (
    <section className="auth-panel">
      <h2>Logout</h2>
      {currentUser ? (
        <>
          <p>You are signed in as {currentUser.name}.</p>
          <button onClick={onLogout}>Sign out</button>
        </>
      ) : (
        <p>No active session.</p>
      )}
    </section>
  )
}

function App() {
  const [view, setView] = useState('login')
  const [users, setUsers] = useState(readStoredUsers)
  const [currentUser, setCurrentUser] = useState(readStoredCurrentUser)
  const [message, setMessage] = useState('')

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser))
      return
    }

    localStorage.removeItem(CURRENT_USER_KEY)
  }, [currentUser])

  const handleRegister = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const hasUser = users.some((user) => user.email === normalizedEmail)

    if (hasUser) {
      setMessage('Email is already registered.')
      return
    }

    const nextUsers = [...users, { name: name.trim(), email: normalizedEmail, password }]
    setUsers(nextUsers)
    setMessage('Registration completed. You can sign in now.')
    setView('login')
  }

  const handleLogin = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const foundUser = users.find(
      (user) => user.email === normalizedEmail && user.password === password,
    )

    if (!foundUser) {
      setMessage('Invalid email or password.')
      return
    }

    setCurrentUser({ name: foundUser.name, email: foundUser.email })
    setMessage('Signed in successfully.')
    setView('logout')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setMessage('Signed out successfully.')
    setView('login')
  }

  return (
    <main className="auth-layout">
      <h1>Auth Pages</h1>

      <nav className="auth-nav">
        <button type="button" onClick={() => setView('login')}>
          Login
        </button>
        <button type="button" onClick={() => setView('register')}>
          Register
        </button>
        {currentUser ? (
          <button type="button" onClick={() => setView('logout')}>
            Logout
          </button>
        ) : null}
      </nav>

      {message ? <p className="message">{message}</p> : null}

      {view === 'login' ? <LoginPage onSubmit={handleLogin} /> : null}
      {view === 'register' ? <RegisterPage onSubmit={handleRegister} /> : null}
      {view === 'logout' && currentUser ? (
        <LogoutPage currentUser={currentUser} onLogout={handleLogout} />
      ) : null}
    </main>
  )
}

export default App
