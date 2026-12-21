import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { signUp } from '../../api/sign-up'
import type { SignUpFormData } from '../../model/schema'

export function RegisterForm() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<SignUpFormData>({
    first_name: '',
    second_name: '',
    email: '',
    phone: '',
    login: '',
    password: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      await signUp(formData)
      navigate('/')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Не удалось зарегистрироваться'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="first_name">Имя</label>
      <input
        id="first_name"
        name="first_name"
        type="text"
        required
        minLength={2}
        value={formData.first_name}
        onChange={handleChange}
      />

      <label htmlFor="second_name">Фамилия</label>
      <input
        id="second_name"
        name="second_name"
        type="text"
        required
        minLength={2}
        value={formData.second_name}
        onChange={handleChange}
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        required
        value={formData.email}
        onChange={handleChange}
      />

      <label htmlFor="phone">Телефон</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        required
        pattern={'(\\+7|8)\\d{10}'}
        value={formData.phone}
        onChange={handleChange}
      />

      <label htmlFor="login">Логин</label>
      <input
        id="login"
        name="login"
        type="text"
        required
        minLength={3}
        pattern="[a-zA-Z0-9]+"
        value={formData.login}
        onChange={handleChange}
      />

      <label htmlFor="password">Пароль</label>
      <input
        id="password"
        name="password"
        type="password"
        required
        minLength={6}
        value={formData.password}
        onChange={handleChange}
      />

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
      </button>

      {error && <p role="alert">{error}</p>}
    </form>
  )
}
