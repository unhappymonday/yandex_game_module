import { useState } from 'react'
import styled from 'styled-components'

import { Button, TextField } from '@/shared/ui'

import { changePassword } from '../../api/change-password'
import type {
  ChangePasswordErrors,
  ChangePasswordFormData,
} from '../../model/schema'
import { validateForm } from '../../model/validation'

const EMPTY_FORM: ChangePasswordFormData = {
  oldPassword: '',
  newPassword: '',
}

export function ChangePasswordForm() {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState<ChangePasswordErrors>({})
  const [apiError, setApiError] = useState<string | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSaved(false)
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const name = e.target.name as keyof ChangePasswordFormData
    const fieldErrors = validateForm({
      ...formData,
      [name]: e.target.value,
    })
    setErrors(prev => ({ ...prev, [name]: fieldErrors[name] }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setApiError(null)
    setIsSaved(false)

    const validationErrors = validateForm(formData)
    setErrors(validationErrors)

    if (Object.values(validationErrors).some(Boolean)) {
      return
    }

    setIsLoading(true)

    try {
      await changePassword(formData)
      setFormData(EMPTY_FORM)
      setIsSaved(true)
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : 'Не удалось обновить пароль'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Fields>
        <TextField
          name="oldPassword"
          label="Старый пароль"
          type="password"
          autoComplete="current-password"
          value={formData.oldPassword}
          error={errors.oldPassword}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <TextField
          name="newPassword"
          label="Новый пароль"
          type="password"
          autoComplete="new-password"
          value={formData.newPassword}
          error={errors.newPassword}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </Fields>
      <Footer>
        <Button type="submit" variant="secondary" disabled={isLoading}>
          {isLoading ? 'Обновление...' : 'Обновить пароль'}
        </Button>
        {isSaved && <Success role="status">Пароль обновлён</Success>}
        {apiError && <Failure role="alert">{apiError}</Failure>}
      </Footer>
    </form>
  )
}

const Fields = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const Footer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 16px;
`

const Success = styled.p`
  margin: 0;
  font-size: 14px;
  color: var(--text-muted-color);
`

const Failure = styled.p`
  margin: 0;
  font-size: 14px;
  color: var(--danger-color);
`
