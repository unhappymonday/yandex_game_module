import type { ButtonHTMLAttributes } from 'react'
import styled, { css } from 'styled-components'

type ButtonVariant = 'primary' | 'secondary'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

export function Button({
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) {
  return <StyledButton $variant={variant} type={type} {...props} />
}

const variants = {
  primary: css`
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: #fff;
  `,
  secondary: css`
    background: var(--surface-secondary-color);
    border-color: var(--border-color);
    color: var(--text-color);
  `,
}

const StyledButton = styled.button<{ $variant: ButtonVariant }>`
  padding: 10px 16px;
  border: 1px solid;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;

  ${({ $variant }) => variants[$variant]}

  &:hover:not(:disabled) {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`
