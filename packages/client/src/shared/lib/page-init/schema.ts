import type { AppDispatch, AppState } from '@/shared/redux'

export type PageInitContext = {
  clientToken?: string
}

export type PageInitArgs = {
  dispatch: AppDispatch
  state: AppState
  ctx: PageInitContext
}
