import type { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit'

export interface AppState {}

export type AppDispatch = ThunkDispatch<AppState, unknown, UnknownAction>
