import { Helmet } from 'react-helmet-async'

import { usePage } from '@/shared/lib/page-init'
import { Header } from '@/widgets/header'
import { RegisterForm } from '@/features/auth/register'

import { initSignUpPage } from '../../model/init'

export const SignUpPage = () => {
  usePage({ initPage: initSignUpPage })

  return (
    <div className="App">
      <Helmet>
        <meta charSet="utf-8" />
        <title>Регистрация</title>
        <meta
          name="description"
          content="Страница регистрации нового пользователя"
        />
      </Helmet>
      <Header />
      <h1>Регистрация</h1>
      <RegisterForm />
    </div>
  )
}
