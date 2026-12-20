import { FriendsPage, initFriendsPage } from '@/pages/friends'
import { initMainPage, MainPage } from '@/pages/main'
import { initNotFoundPage, NotFoundPage } from '@/pages/not-found'
import { ROUTES } from '@/shared/config'

export const routes = [
  {
    path: ROUTES.MAIN,
    Component: MainPage,
    fetchData: initMainPage,
  },
  {
    path: ROUTES.FRIENDS,
    Component: FriendsPage,
    fetchData: initFriendsPage,
  },
  {
    path: '*',
    Component: NotFoundPage,
    fetchData: initNotFoundPage,
  },
]
