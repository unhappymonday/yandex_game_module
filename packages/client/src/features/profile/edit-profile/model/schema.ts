export type EditProfileFormData = {
  first_name: string
  second_name: string
  login: string
  email: string
}

export type EditProfileErrors = Partial<
  Record<keyof EditProfileFormData, string>
>

export type UpdateProfilePayload = EditProfileFormData & {
  display_name: string
  phone: string
}
