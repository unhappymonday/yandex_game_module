import { validateField } from '@/shared/lib/validation'

import type { EditProfileErrors, EditProfileFormData } from './schema'

export const validateForm = (data: EditProfileFormData): EditProfileErrors => {
  const errors: EditProfileErrors = {}

  for (const key of Object.keys(data)) {
    const fieldName = key as keyof EditProfileFormData
    const error = validateField(fieldName, data[fieldName])
    if (error) {
      errors[fieldName] = error
    }
  }

  return errors
}
