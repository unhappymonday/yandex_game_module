import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { selectUser, selectUserError } from '@/entities/user'
import { ChangePasswordForm } from '@/features/profile/change-password'
import { EditProfileForm } from '@/features/profile/edit-profile'
import { ROUTES } from '@/shared/config'
import { usePage } from '@/shared/lib/page-init'
import { useAppSelector } from '@/shared/redux'
import { Card } from '@/shared/ui'
import { Header } from '@/widgets/header'

import { initProfilePage } from '../../model/init'
import { PROFILE_STATS, RECENT_GAMES } from '../../model/mocks'
import { ProfileCard } from '../profile-card/profile-card'
import { RecentGames } from '../recent-games/recent-games'

export function ProfilePage() {
  usePage({ initPage: initProfilePage })

  const user = useAppSelector(selectUser)
  const error = useAppSelector(selectUserError)

  return (
    <Wrapper>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Профиль</title>
        <meta
          name="description"
          content="Страница профиля: личные данные, аватар и смена пароля"
        />
      </Helmet>
      <Header />
      {user ? (
        <Layout>
          <ProfileCard stats={PROFILE_STATS} />
          <Column>
            <Card title="Личные данные">
              <EditProfileForm />
            </Card>
            <Card title="Смена пароля">
              <ChangePasswordForm />
            </Card>
            <RecentGames games={RECENT_GAMES} />
          </Column>
        </Layout>
      ) : (
        <Message>
          {error ? (
            <>
              Не удалось загрузить профиль. Войдите в аккаунт или{' '}
              <Link to={ROUTES.SIGN_UP}>зарегистрируйтесь</Link>.
            </>
          ) : (
            'Загрузка...'
          )}
        </Message>
      )}
    </Wrapper>
  )
}

const Wrapper = styled.div`
  min-height: 100vh;
  background: var(--background-color);
  color: var(--text-color);
  font-family: Inter, system-ui, -apple-system, 'Segoe UI', sans-serif;

  a {
    color: var(--primary-color);
  }
`

const Layout = styled.main`
  display: grid;
  grid-template-columns: 340px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
  max-width: 1240px;
  margin: 0 auto;
  padding: 40px 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const Message = styled.p`
  margin: 0;
  padding: 40px 24px;
  text-align: center;
  color: var(--text-muted-color);
`
