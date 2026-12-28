import { fetchUserThunk, selectUser } from '@/entities/user'
import type { PageInitArgs } from '@/shared/lib/page-init'

export async function initProfilePage({ dispatch, state }: PageInitArgs) {
  if (!selectUser(state)) {
    return dispatch(fetchUserThunk())
  }
}
