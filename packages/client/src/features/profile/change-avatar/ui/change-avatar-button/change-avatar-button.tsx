import { useRef, useState } from 'react'
import styled from 'styled-components'

import { setUser } from '@/entities/user'
import { useAppDispatch } from '@/shared/redux'
import { Button } from '@/shared/ui'

import { uploadAvatar } from '../../api/upload-avatar'

export function ChangeAvatarButton() {
  const dispatch = useAppDispatch()
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''

    if (!file) {
      return
    }

    if (!file.type.startsWith('image/')) {
      setError('Выберите изображение')
      return
    }

    setError(null)
    setIsLoading(true)

    try {
      dispatch(setUser(await uploadAvatar(file)))
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Не удалось загрузить аватар'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Wrapper>
      <HiddenInput
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label="Файл аватара"
        onChange={handleChange}
      />
      <Button
        variant="secondary"
        disabled={isLoading}
        onClick={() => inputRef.current?.click()}>
        {isLoading ? 'Загрузка...' : 'Сменить аватар'}
      </Button>
      {error && <Failure role="alert">{error}</Failure>}
    </Wrapper>
  )
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`

const HiddenInput = styled.input`
  display: none;
`

const Failure = styled.p`
  margin: 0;
  font-size: 12px;
  color: var(--danger-color);
`
