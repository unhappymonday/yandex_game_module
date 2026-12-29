import styled from 'styled-components'

import { RESOURCES_URL } from '@/shared/config'
import { useAppSelector } from '@/shared/redux'

import { selectUser } from '../../model/slice'

type UserAvatarProps = {
  size?: number
}

export function UserAvatar({ size = 96 }: UserAvatarProps) {
  const user = useAppSelector(selectUser)

  if (user?.avatar) {
    return (
      <Image
        src={`${RESOURCES_URL}${user.avatar}`}
        alt={`Аватар ${user.login}`}
        $size={size}
      />
    )
  }

  const initials = user
    ? `${user.first_name.charAt(0)}${user.second_name.charAt(0)}`
    : ''

  return (
    <Placeholder $size={size} aria-label="Аватар не загружен">
      {initials.toUpperCase()}
    </Placeholder>
  )
}

const Image = styled.img<{ $size: number }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: 50%;
  object-fit: cover;
`

const Placeholder = styled.div<{ $size: number }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: 50%;
  background: var(--surface-secondary-color);
  font-size: ${({ $size }) => Math.round($size / 3)}px;
  font-weight: 700;
  color: var(--text-muted-color);
`
