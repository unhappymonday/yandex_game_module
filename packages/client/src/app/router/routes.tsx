import { FriendsPage, initFriendsPage } from '@/pages/friends'
import { initMainPage, MainPage } from '@/pages/main'
import { initNotFoundPage, NotFoundPage } from '@/pages/not-found'
import { initSignUpPage, SignUpPage } from '@/pages/sign-up'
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
    path: ROUTES.NOT_FOUND,
    Component: NotFoundPage,
    fetchData: initNotFoundPage,
  },
  {
    path: ROUTES.SIGN_UP,
    Component: SignUpPage,
    fetchData: initSignUpPage,
  },
  {
    path: '*',
    Component: NotFoundPage,
    fetchData: initNotFoundPage,
  },
]
