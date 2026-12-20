import { Link } from 'react-router-dom'

import { ROUTES } from '@/shared/config'

export function Header() {
  return (
    <nav>
      <ul>
        <li>
          <Link to={ROUTES.MAIN}>Главная</Link>
        </li>
        <li>
          <Link to={ROUTES.FRIENDS}>Страница со списком друзей</Link>
        </li>
        <li>
          <Link to={ROUTES.NOT_FOUND}>404</Link>
        </li>
      </ul>
    </nav>
  )
}
