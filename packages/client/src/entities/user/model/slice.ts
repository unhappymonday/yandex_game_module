import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'

import type { AppState } from '@/shared/redux'

import { getUser } from '../api/get-user'
import type { User, UserState } from './schema'

declare module '@/shared/redux/schema' {
  interface AppState {
    user: UserState
  }
}

const initialState: UserState = {
  data: null,
  isLoading: false,
  error: null,
}

export const fetchUserThunk = createAsyncThunk(
  'user/fetchUserThunk',
  async (_: void) => getUser()
)

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, { payload }: PayloadAction<User>) => {
      state.data = payload
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUserThunk.pending, state => {
        state.data = null
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchUserThunk.fulfilled, (state, { payload }) => {
        state.data = payload
        state.isLoading = false
      })
      .addCase(fetchUserThunk.rejected, (state, { error }) => {
        state.isLoading = false
        state.error = error.message ?? 'Не удалось загрузить пользователя'
      })
  },
})

export const { setUser } = userSlice.actions

export const selectUser = (state: AppState) => state.user.data

export const selectIsLoadingUser = (state: AppState) => state.user.isLoading

export const selectUserError = (state: AppState) => state.user.error

export const userReducer = userSlice.reducer
