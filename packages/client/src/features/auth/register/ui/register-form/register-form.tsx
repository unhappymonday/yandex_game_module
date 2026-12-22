import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { signUp } from '../../api/sign-up'
import type { SignUpFormData } from '../../model/schema'
import { validateForm } from '../../model/validation'

export const RegisterForm = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<SignUpFormData>({
    first_name: '',
    second_name: '',
    email: '',
    phone: '',
    login: '',
    password: '',
  })
  const [errors, setErrors] = useState<Record<keyof SignUpFormData, string>>({
    first_name: '',
    second_name: '',
    email: '',
    phone: '',
    login: '',
    password: '',
  })
  const [apiError, setApiError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const fieldErrors = validateForm({
      ...formData,
      [name]: value,
    })
    setErrors(prev => ({
      ...prev,
      [name]: fieldErrors[name as keyof SignUpFormData] ?? '',
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setApiError(null)

    const validationErrors = validateForm(formData)
    setErrors(validationErrors as Record<keyof SignUpFormData, string>)

    if (Object.values(validationErrors).some(Boolean)) {
      return
    }

    setIsLoading(true)

    try {
      await signUp(formData)
      navigate('/')
    } catch (err) {
      setApiError(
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
        onBlur={handleBlur}
      />
      {errors.first_name && <p style={{ color: 'red' }}>{errors.first_name}</p>}

      <label htmlFor="second_name">Фамилия</label>
      <input
        id="second_name"
        name="second_name"
        type="text"
        required
        minLength={2}
        value={formData.second_name}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.second_name && (
        <p style={{ color: 'red' }}>{errors.second_name}</p>
      )}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        required
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}

      <label htmlFor="phone">Телефон</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        required
        pattern={'(\\+7|8)\\d{10}'}
        value={formData.phone}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.phone && <p style={{ color: 'red' }}>{errors.phone}</p>}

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
        onBlur={handleBlur}
      />
      {errors.login && <p style={{ color: 'red' }}>{errors.login}</p>}

      <label htmlFor="password">Пароль</label>
      <input
        id="password"
        name="password"
        type="password"
        required
        minLength={6}
        value={formData.password}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
      </button>

      {apiError && <p role="alert">{apiError}</p>}
    </form>
  )
}
