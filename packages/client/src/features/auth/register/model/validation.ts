import type { SignUpErrors, SignUpFormData } from './schema'

export const validateField = (
  name: keyof SignUpFormData,
  value: string
): string | undefined => {
  if (!value.trim()) {
    return 'Обязательное поле'
  }

  if (name === 'first_name' && value.length < 2) {
    return 'Минимальная длина поля 2 символа'
  }

  if (name === 'second_name' && value.length < 2) {
    return 'Минимальная длина поля 2 символа'
  }

  if (name === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      return 'Некорректный email'
    }
  }

  if (name === 'phone') {
    const phoneRegex = /(\+7|8)\d{10}/
    if (!phoneRegex.test(value)) {
      return 'Некорректный номер телефона'
    }
  }

  if (name === 'login') {
    if (value.length < 3) {
      return 'Минимальная длина поля 3 символа'
    }
    const loginRegex = /^[a-zA-Z0-9]+$/
    if (!loginRegex.test(value)) {
      return 'Логин может содержать только буквы и цифры'
    }
  }

  if (name === 'password' && value.length < 6) {
    return 'Минимальная длина поля 6 символов'
  }

  return undefined
}

export const validateForm = (data: SignUpFormData): SignUpErrors => {
  const errors: SignUpErrors = {}

  for (const key of Object.keys(data)) {
    const fieldName = key as keyof SignUpFormData
    const error = validateField(fieldName, data[fieldName])
    if (error) {
      errors[fieldName] = error
    }
  }

  return errors
}
