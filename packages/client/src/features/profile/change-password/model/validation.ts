import { validateField } from '@/shared/lib/validation'

import type { ChangePasswordErrors, ChangePasswordFormData } from './schema'

export const validateForm = ({
  oldPassword,
  newPassword,
}: ChangePasswordFormData): ChangePasswordErrors => {
  const errors: ChangePasswordErrors = {}

  if (!oldPassword.trim()) {
    errors.oldPassword = 'Обязательное поле'
  }

  const newPasswordError = validateField('password', newPassword)

  if (newPasswordError) {
    errors.newPassword = newPasswordError
  } else if (newPassword === oldPassword) {
    errors.newPassword = 'Новый пароль должен отличаться от старого'
  }

  return errors
}
