export interface User {
  name: string
  secondName: string
}

export interface UserState {
  data: User | null
  isLoading: boolean
}
