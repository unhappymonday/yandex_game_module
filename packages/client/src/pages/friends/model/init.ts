import { fetchFriendsThunk } from '@/entities/friend'
import { fetchUserThunk, selectUser } from '@/entities/user'
import type { PageInitArgs } from '@/shared/lib/page-init'

export function initFriendsPage({ dispatch, state }: PageInitArgs) {
  const queue: Array<Promise<unknown>> = [dispatch(fetchFriendsThunk())]
  if (!selectUser(state)) {
    queue.push(dispatch(fetchUserThunk()))
  }
  return Promise.all(queue)
}
