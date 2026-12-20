export interface Friend {
  name: string
  secondName: string
  avatar: string
}

export interface FriendsState {
  data: Array<Friend>
  isLoading: boolean
}
