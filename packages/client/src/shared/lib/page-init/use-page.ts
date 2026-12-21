import { useEffect } from 'react'

import { useAppDispatch, useAppStore } from '@/shared/redux'

import { getCookie } from './get-cookie'
import type { PageInitArgs, PageInitContext } from './schema'

function createContext(): PageInitContext {
  return { clientToken: getCookie('token') }
}

type UsePageParams = {
  initPage: (data: PageInitArgs) => Promise<unknown>
}

export function usePage({ initPage }: UsePageParams) {
  const dispatch = useAppDispatch()
  const store = useAppStore()

  useEffect(() => {
    initPage({
      dispatch,
      state: store.getState(),
      ctx: createContext(),
    })
  }, [])
}
