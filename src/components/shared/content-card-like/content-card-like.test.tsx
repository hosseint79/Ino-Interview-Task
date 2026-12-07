import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Like } from './content-card-like'

const { mutateAsync } = vi.hoisted(() => ({
  mutateAsync: vi.fn(() => new Promise(() => undefined)),
}))

vi.mock('../../../services/apis/content/content.api', () => ({
  useLikeMutation: () => ({ mutateAsync, isError: false }),
}))

describe('Like', () => {
  beforeEach(() => {
    mutateAsync.mockReset()
    mutateAsync.mockImplementation(() => new Promise(() => undefined))
  })

  it('updates the button optimistically after a click', () => {
    const queryClient = new QueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <Like contentId="content-1" isLiked={false} likeCount={5} />
      </QueryClientProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Like' }))

    expect(screen.getByRole('button', { name: 'Unlike' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByText('6')).toBeInTheDocument()
    expect(mutateAsync).toHaveBeenCalledWith(true, expect.any(Object))
  })

  it('rolls back the optimistic change when the request fails', async () => {
    let rejectMutation: (reason?: unknown) => void = () => undefined
    mutateAsync.mockImplementation(
      () =>
        new Promise((_, reject: (reason?: unknown) => void) => {
          rejectMutation = reject
        }),
    )
    const queryClient = new QueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <Like contentId="content-1" isLiked={false} likeCount={5} />
      </QueryClientProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Like' }))
    expect(screen.getByRole('button', { name: 'Unlike' })).toBeInTheDocument()

    rejectMutation(new Error('Request failed'))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Like' })).toHaveAttribute(
        'aria-pressed',
        'false',
      )
      expect(screen.getByText('5')).toBeInTheDocument()
    })
  })
})
