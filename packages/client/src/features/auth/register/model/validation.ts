import { validateField } from '@/shared/lib/validation'

import type { SignUpErrors, SignUpFormData } from './schema'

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
