import { validateForm } from './validation'

describe('validateForm смены пароля', () => {
  test('требует оба поля', () => {
    expect(validateForm({ oldPassword: '', newPassword: '' })).toEqual({
      oldPassword: 'Обязательное поле',
      newPassword: 'Обязательное поле',
    })
  })

  test('проверяет длину нового пароля', () => {
    expect(
      validateForm({ oldPassword: 'old-password', newPassword: '123' })
    ).toEqual({ newPassword: 'Минимальная длина поля 6 символов' })
  })

  test('не принимает новый пароль, совпадающий со старым', () => {
    expect(
      validateForm({ oldPassword: 'password', newPassword: 'password' })
    ).toEqual({ newPassword: 'Новый пароль должен отличаться от старого' })
  })

  test('пропускает корректные данные', () => {
    expect(
      validateForm({ oldPassword: 'old-password', newPassword: 'new-password' })
    ).toEqual({})
  })
})
