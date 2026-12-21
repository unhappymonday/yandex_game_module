import { useAppSelector } from '@/shared/redux'

import { selectUser } from '../../model/slice'

export function UserInfo() {
  const user = useAppSelector(selectUser)

  if (!user) {
    return <p>Пользователь не найден!</p>
  }

  return (
    <div>
      <p>{user.name}</p>
      <p>{user.secondName}</p>
    </div>
  )
}
