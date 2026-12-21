import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

import { SERVER_HOST } from '@/shared/config'
import type { AppState } from '@/shared/redux'

import type { Friend, FriendsState } from './schema'

declare module '@/shared/redux/schema' {
  interface AppState {
    friends: FriendsState
  }
}

const initialState: FriendsState = {
  data: [],
  isLoading: false,
}

export const fetchFriendsThunk = createAsyncThunk(
  'user/fetchFriendsThunk',
  async (_: void) => {
    const url = `${SERVER_HOST}/friends`
    return fetch(url).then(res => res.json())
  }
)

export const friendsSlice = createSlice({
  name: 'friends',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchFriendsThunk.pending.type, state => {
        state.data = []
        state.isLoading = true
      })
      .addCase(
        fetchFriendsThunk.fulfilled.type,
        (state, { payload }: PayloadAction<Friend[]>) => {
          state.data = payload
          state.isLoading = false
        }
      )
      .addCase(fetchFriendsThunk.rejected.type, state => {
        state.isLoading = false
      })
  },
})

export const selectFriends = (state: AppState) => state.friends.data

export const selectIsLoadingFriends = (state: AppState) =>
  state.friends.isLoading

export const friendsReducer = friendsSlice.reducer
