import { FriendsPage, initFriendsPage } from '@/pages/friends'
import { initMainPage, MainPage } from '@/pages/main'
import { initNotFoundPage, NotFoundPage } from '@/pages/not-found'
import { initProfilePage, ProfilePage } from '@/pages/profile'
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
    path: ROUTES.PROFILE,
    Component: ProfilePage,
    fetchData: initProfilePage,
  },
  {
    path: '*',
    Component: NotFoundPage,
    fetchData: initNotFoundPage,
  },
]
