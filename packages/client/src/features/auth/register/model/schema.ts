export type SignUpFormData = {
  first_name: string
  second_name: string
  email: string
  phone: string
  login: string
  password: string
}

export type SignUpResponse = { id: number }

export type ApiErrorResponse = { reason: string }

export type SignUpErrors = Partial<Record<keyof SignUpFormData, string>>
