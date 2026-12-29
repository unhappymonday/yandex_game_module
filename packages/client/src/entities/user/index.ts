export type { User, UserState } from './model/schema'
export {
  fetchUserThunk,
  selectIsLoadingUser,
  selectUser,
  selectUserError,
  setUser,
  userReducer,
} from './model/slice'
export { UserAvatar } from './ui/avatar/avatar'
export { UserInfo } from './ui/info/info'
