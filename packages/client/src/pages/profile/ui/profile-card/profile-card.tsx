import styled from 'styled-components'

import { selectUser, UserAvatar } from '@/entities/user'
import { ChangeAvatarButton } from '@/features/profile/change-avatar'
import { useAppSelector } from '@/shared/redux'
import { Card } from '@/shared/ui'

import type { ProfileStats } from '../../model/mocks'

type ProfileCardProps = {
  stats: ProfileStats
}

export function ProfileCard({ stats }: ProfileCardProps) {
  const user = useAppSelector(selectUser)

  if (!user) {
    return null
  }

  return (
    <Card>
      <Top>
        <UserAvatar size={96} />
        <Login>{user.login}</Login>
        <FullName>
          {user.first_name} {user.second_name}
        </FullName>
        <ChangeAvatarButton />
      </Top>
      <Stats>
        <Stat>
          <StatValue $accent>{stats.record.toLocaleString('ru-RU')}</StatValue>
          <StatLabel>Рекорд</StatLabel>
        </Stat>
        <Stat>
          <StatValue>{stats.gamesCount}</StatValue>
          <StatLabel>Игр</StatLabel>
        </Stat>
        <Stat>
          <StatValue>#{stats.place}</StatValue>
          <StatLabel>Место</StatLabel>
        </Stat>
      </Stats>
    </Card>
  )
}

const Top = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`

const Login = styled.p`
  margin: 16px 0 4px;
  font-size: 18px;
  font-weight: 700;
`

const FullName = styled.p`
  margin: 0 0 16px;
  font-size: 14px;
  color: var(--text-muted-color);
`

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 24px 0 0;
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
  text-align: center;
`

const Stat = styled.div`
  display: flex;
  flex-direction: column-reverse;
  gap: 8px;
`

const StatValue = styled.dd<{ $accent?: boolean }>`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: ${({ $accent }) =>
    $accent ? 'var(--primary-color)' : 'var(--text-color)'};
`

const StatLabel = styled.dt`
  font-size: 13px;
  color: var(--text-muted-color);
`
