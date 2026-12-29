import type { User } from '@/entities/user'
import { request } from '@/shared/api'

export const uploadAvatar = (file: File) => {
  const body = new FormData()
  body.append('avatar', file)

  return request<User>('/user/profile/avatar', {
    method: 'PUT',
    body,
  })
}
