export type ProfileStats = {
  record: number
  gamesCount: number
  place: number
}

export type RecentGame = {
  id: number
  playedAt: string
  score: number
}

export const PROFILE_STATS: ProfileStats = {
  record: 48200,
  gamesCount: 64,
  place: 17,
}

export const RECENT_GAMES: RecentGame[] = [
  { id: 1, playedAt: 'Сегодня, 14:20', score: 12480 },
  { id: 2, playedAt: 'Вчера, 21:05', score: 48200 },
  { id: 3, playedAt: '01.05, 18:40', score: 9760 },
]
