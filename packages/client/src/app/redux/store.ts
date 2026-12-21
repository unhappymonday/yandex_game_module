import { combineReducers } from 'redux'
import { configureStore } from '@reduxjs/toolkit'

import { friendsReducer } from '@/entities/friend'
import { userReducer } from '@/entities/user'

export const reducer = combineReducers({
  friends: friendsReducer,
  user: userReducer,
})

export const store = configureStore({
  reducer,
})

export type RootState = ReturnType<typeof reducer>
export type AppDispatch = typeof store.dispatch
