import { Helmet } from 'react-helmet-async'

import { selectFriends, selectIsLoadingFriends } from '@/entities/friend'
import { selectUser } from '@/entities/user'
import { usePage } from '@/shared/lib/page-init'
import { useAppSelector } from '@/shared/redux'
import { Header } from '@/widgets/header'

import { initFriendsPage } from '../../model/init'

export function FriendsPage() {
  const friends = useAppSelector(selectFriends)
  const isLoading = useAppSelector(selectIsLoadingFriends)
  const user = useAppSelector(selectUser)

  usePage({ initPage: initFriendsPage })

  return (
    <div className="App">
      <Helmet>
        <meta charSet="utf-8" />
        <title>Список друзей</title>
        <meta
          name="description"
          content="Страница со списком друзей и с информацией о пользователе"
        />
      </Helmet>
      <Header />
      {user ? (
        <>
          <h3>Информация о пользователе:</h3>{' '}
          <p>
            {user.first_name} {user.second_name}
          </p>
        </>
      ) : (
        <h3>Пользователь не найден</h3>
      )}
      {isLoading ? (
        'Загрузка списка...'
      ) : (
        <ul>
          {friends.map(friend => (
            <li key={friend.name}>
              {friend.name} {friend.secondName}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
