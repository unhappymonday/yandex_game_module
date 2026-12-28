export type ChangePasswordFormData = {
  oldPassword: string
  newPassword: string
}

export type ChangePasswordErrors = Partial<
  Record<keyof ChangePasswordFormData, string>
>
