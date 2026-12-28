import { useAppSelector } from '@/shared/redux'

import { selectUser } from '../../model/slice'

export function UserInfo() {
  const user = useAppSelector(selectUser)

  if (!user) {
    return <p>Пользователь не найден!</p>
  }

  return (
    <div>
      <p>{user.first_name}</p>
      <p>{user.second_name}</p>
    </div>
  )
}
