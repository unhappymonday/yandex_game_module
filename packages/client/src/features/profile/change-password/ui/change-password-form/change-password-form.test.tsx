import { fireEvent, render, screen, waitFor } from '@testing-library/react'

import { ChangePasswordForm } from './change-password-form'

const fetchMock = jest.fn()

beforeEach(() => {
  fetchMock.mockReset()
  global.fetch = fetchMock
})

function fillAndSubmit(oldPassword: string, newPassword: string) {
  fireEvent.change(screen.getByLabelText('Старый пароль'), {
    target: { value: oldPassword },
  })
  fireEvent.change(screen.getByLabelText('Новый пароль'), {
    target: { value: newPassword },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Обновить пароль' }))
}

test('не отправляет запрос при ошибках валидации', () => {
  render(<ChangePasswordForm />)

  fillAndSubmit('old-password', '123')

  expect(screen.getByText('Минимальная длина поля 6 символов')).toBeDefined()
  expect(fetchMock).not.toHaveBeenCalled()
})

test('отправляет пароли и очищает форму после успеха', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    status: 200,
    text: async () => 'OK',
  })
  render(<ChangePasswordForm />)

  fillAndSubmit('old-password', 'new-password')

  await waitFor(() => expect(screen.getByText('Пароль обновлён')).toBeDefined())

  const [url, init] = fetchMock.mock.calls[0]
  expect(url).toBe('https://ya-praktikum.tech/api/v2/user/password')
  expect(init.method).toBe('PUT')
  expect(init.credentials).toBe('include')
  expect(JSON.parse(init.body)).toEqual({
    oldPassword: 'old-password',
    newPassword: 'new-password',
  })
  expect(
    (screen.getByLabelText('Старый пароль') as HTMLInputElement).value
  ).toBe('')
})

test('показывает причину ошибки от API', async () => {
  fetchMock.mockResolvedValue({
    ok: false,
    status: 400,
    text: async () => JSON.stringify({ reason: 'Password is incorrect' }),
  })
  render(<ChangePasswordForm />)

  fillAndSubmit('old-password', 'new-password')

  await waitFor(() =>
    expect(screen.getByRole('alert').textContent).toBe('Password is incorrect')
  )
})
