import { PRACTICUM_API_URL } from '@/shared/config'
import type {
  ApiErrorResponse,
  SignUpFormData,
  SignUpResponse,
} from '../model/schema'

export const signUp = async (data: SignUpFormData): Promise<SignUpResponse> => {
  const res = await fetch(`${PRACTICUM_API_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const error = (await res.json()) as ApiErrorResponse
    const reason = error.reason ?? 'Не удалось зарегистрироваться'
    throw new Error(reason)
  }

  return res.json() as Promise<SignUpResponse>
}
