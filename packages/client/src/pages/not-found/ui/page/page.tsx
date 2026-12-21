import { Helmet } from 'react-helmet-async'

import { usePage } from '@/shared/lib/page-init'
import { Header } from '@/widgets/header'

import { initNotFoundPage } from '../../model/init'

export function NotFoundPage() {
  usePage({ initPage: initNotFoundPage })

  return (
    <div className="App">
      <Helmet>
        <meta charSet="utf-8" />
        <title>404</title>
        <meta name="description" content="Страница не найдена" />
      </Helmet>
      <Header />
      Страница не найдена!
    </div>
  )
}
