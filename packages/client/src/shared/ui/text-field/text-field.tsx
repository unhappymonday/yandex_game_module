import type { InputHTMLAttributes } from 'react'
import styled from 'styled-components'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  name: string
  label: string
  error?: string
}

export function TextField({
  name,
  label,
  error,
  id = name,
  ...props
}: TextFieldProps) {
  return (
    <Wrapper>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        $invalid={Boolean(error)}
        {...props}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  )
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`

const Label = styled.label`
  font-size: 14px;
  color: var(--text-muted-color);
`

const Input = styled.input<{ $invalid: boolean }>`
  padding: 12px 14px;
  background: var(--background-color);
  border: 1px solid
    ${({ $invalid }) =>
      $invalid ? 'var(--danger-color)' : 'var(--border-color)'};
  border-radius: 8px;
  font-size: 16px;
  color: var(--text-color);
  outline: none;

  &:focus {
    border-color: var(--primary-color);
  }
`

const ErrorText = styled.p`
  margin: 0;
  font-size: 12px;
  color: var(--danger-color);
`
