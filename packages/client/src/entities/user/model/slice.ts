import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

import { SERVER_HOST } from '@/shared/config'
import type { AppState } from '@/shared/redux'

import type { User, UserState } from './schema'

declare module '@/shared/redux/schema' {
  interface AppState {
    user: UserState
  }
}

const initialState: UserState = {
  data: null,
  isLoading: false,
}

export const fetchUserThunk = createAsyncThunk(
  'user/fetchUserThunk',
  async (_: void) => {
    const url = `${SERVER_HOST}/user`
    return fetch(url).then(res => res.json())
  }
)

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchUserThunk.pending.type, state => {
        state.data = null
        state.isLoading = true
      })
      .addCase(
        fetchUserThunk.fulfilled.type,
        (state, { payload }: PayloadAction<User>) => {
          state.data = payload
          state.isLoading = false
        }
      )
      .addCase(fetchUserThunk.rejected.type, state => {
        state.isLoading = false
      })
  },
})

export const selectUser = (state: AppState) => state.user.data

export const userReducer = userSlice.reducer
