import { configureStore } from '@reduxjs/toolkit'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'

import { userReducer } from '../../model/slice'
import { UserInfo } from './info'

test('показывает заглушку, если пользователя нет', () => {
  const store = configureStore({
    reducer: { user: userReducer },
  })

  render(
    <Provider store={store}>
      <UserInfo />
    </Provider>
  )
  expect(screen.getByText('Пользователь не найден!')).toBeDefined()
})
