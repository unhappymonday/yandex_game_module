import type { ReactNode } from 'react'
import styled from 'styled-components'

type CardProps = {
  title?: string
  children: ReactNode
  className?: string
}

export function Card({ title, children, className }: CardProps) {
  return (
    <Section className={className}>
      {title && <Title>{title}</Title>}
      {children}
    </Section>
  )
}

const Section = styled.section`
  padding: 24px;
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 12px;
`

const Title = styled.h2`
  margin: 0 0 20px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-color);
`
