import type { User } from '@/entities/user'
import { request } from '@/shared/api'

import type { UpdateProfilePayload } from '../model/schema'

export const updateProfile = (data: UpdateProfilePayload) =>
  request<User>('/user/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  })
