import { PRACTICUM_API_URL } from '@/shared/config'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const DEFAULT_ERROR = 'Не удалось выполнить запрос'

function parseBody(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function getReason(body: unknown): string | undefined {
  if (typeof body === 'object' && body !== null && 'reason' in body) {
    const { reason } = body as { reason?: unknown }
    return typeof reason === 'string' ? reason : undefined
  }
  return undefined
}

export async function request<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const hasJsonBody = typeof init.body === 'string'

  const res = await fetch(`${PRACTICUM_API_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: hasJsonBody
      ? { 'Content-Type': 'application/json', ...init.headers }
      : init.headers,
  })

  const body = parseBody(await res.text())

  if (!res.ok) {
    throw new ApiError(getReason(body) ?? DEFAULT_ERROR, res.status)
  }

  return body as T
}
