import { useState } from 'react'
import styled from 'styled-components'

import { selectUser, setUser } from '@/entities/user'
import { useAppDispatch, useAppSelector } from '@/shared/redux'
import { Button, TextField } from '@/shared/ui'

import { updateProfile } from '../../api/update-profile'
import type { EditProfileErrors, EditProfileFormData } from '../../model/schema'
import { validateForm } from '../../model/validation'

const FIELDS: { name: keyof EditProfileFormData; label: string }[] = [
  { name: 'first_name', label: 'Имя' },
  { name: 'second_name', label: 'Фамилия' },
  { name: 'login', label: 'Логин' },
  { name: 'email', label: 'Email' },
]

export function EditProfileForm() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  const [formData, setFormData] = useState<EditProfileFormData>({
    first_name: user?.first_name ?? '',
    second_name: user?.second_name ?? '',
    login: user?.login ?? '',
    email: user?.email ?? '',
  })
  const [errors, setErrors] = useState<EditProfileErrors>({})
  const [apiError, setApiError] = useState<string | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  if (!user) {
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSaved(false)
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const name = e.target.name as keyof EditProfileFormData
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
      const updatedUser = await updateProfile({
        ...formData,
        display_name: user.display_name ?? '',
        phone: user.phone,
      })
      dispatch(setUser(updatedUser))
      setIsSaved(true)
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : 'Не удалось сохранить данные'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Fields>
        {FIELDS.map(({ name, label }) => (
          <TextField
            key={name}
            name={name}
            label={label}
            type={name === 'email' ? 'email' : 'text'}
            value={formData[name]}
            error={errors[name]}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ))}
      </Fields>
      <Footer>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Сохранение...' : 'Сохранить'}
        </Button>
        {isSaved && <Success role="status">Данные сохранены</Success>}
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
