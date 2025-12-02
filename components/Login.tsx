'use client'
import React from 'react'

const DEFAULT_USERS = [
  { user: 'guest', pass: 'guest123', role: 'viewer' },
  { user: 'aethon', pass: process.env.NEXT_PUBLIC_AETHON_PW || 'REPLACE_ME', role: 'admin' }
]

export default function Login({ onLogin }: { onLogin: (u: any) => void }) {
  const [user, setUser] = React.useState('')
  const [pass, setPass] = React.useState('')

  React.useEffect(() => {
    // ensure same credential behavior on mobile/pc: store a copy in localStorage (read-only here)
    if (!localStorage.getItem('pv_users')) {
      localStorage.setItem('pv_users', JSON.stringify(DEFAULT_USERS))
    }
  }, [])

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('pv_users') || '[]')
    const found = users.find((u: any) => u.user === user && u.pass === pass)
    if (found) {
      const payload = { user: found.user, role: found.role }
      localStorage.setItem('pv_auth', JSON.stringify(payload))
      onLogin(payload)
    } else {
      alert('Credenciais inválidas')
    }
  }

  return (
    <div className="login-root">
      <div className="login-card">
        <img src="/pngpv.png" alt="logo" className="logo" />
        <form onSubmit={handle} className="login-form">
          <label>Usuário<input value={user} onChange={e => setUser(e.target.value)} /></label>
          <label>Senha<input type="password" value={pass} onChange={e => setPass(e.target.value)} /></label>
          <button type="submit" className="btn">Entrar</button>
        </form>
        <p className="hint">Somente alguns usuários podem adicionar/alterar fotos e legendas.</p>
      </div>
    </div>
  )
}
