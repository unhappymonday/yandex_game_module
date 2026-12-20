export type { Friend, FriendsState } from './model/schema'
export {
  fetchFriendsThunk,
  friendsReducer,
  selectFriends,
  selectIsLoadingFriends,
} from './model/slice'
