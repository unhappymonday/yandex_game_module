import { request } from '@/shared/api'

import type { ChangePasswordFormData } from '../model/schema'

export const changePassword = (data: ChangePasswordFormData) =>
  request<string>('/user/password', {
    method: 'PUT',
    body: JSON.stringify(data),
  })
