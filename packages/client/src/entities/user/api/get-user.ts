import { request } from '@/shared/api'

import type { User } from '../model/schema'

export const getUser = () => request<User>('/auth/user')
