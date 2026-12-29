import styled from 'styled-components'

import { Card } from '@/shared/ui'

import type { RecentGame } from '../../model/mocks'

type RecentGamesProps = {
  games: RecentGame[]
}

export function RecentGames({ games }: RecentGamesProps) {
  return (
    <Card title="Последние игры">
      {games.length === 0 ? (
        <Empty>Сыгранных игр пока нет</Empty>
      ) : (
        <List>
          {games.map(game => (
            <Item key={game.id}>
              <span>{game.playedAt}</span>
              <Score>{game.score.toLocaleString('ru-RU')}</Score>
            </Item>
          ))}
        </List>
      )}
    </Card>
  )
}

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`

const Item = styled.li`
  display: flex;
  justify-content: space-between;
  padding: 14px 0;
  font-size: 14px;
  color: var(--text-muted-color);

  & + & {
    border-top: 1px solid var(--border-color);
  }
`

const Score = styled.span`
  font-weight: 700;
  color: var(--primary-color);
`

const Empty = styled.p`
  margin: 0;
  font-size: 14px;
  color: var(--text-muted-color);
`
