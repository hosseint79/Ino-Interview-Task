import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Mark } from './content-card-mark'

const { mutateAsync } = vi.hoisted(() => ({
  mutateAsync: vi.fn(() => new Promise(() => undefined)),
}))

vi.mock('../../../services/apis/content/content.api', () => ({
  useSaveMutation: () => ({ mutateAsync, isError: false }),
}))

describe('Mark', () => {
  beforeEach(() => {
    mutateAsync.mockReset()
    mutateAsync.mockImplementation(() => new Promise(() => undefined))
  })

  it('updates the button optimistically after a click', () => {
    const queryClient = new QueryClient()

    render(
      <QueryClientProvider client={queryClient}>
        <Mark contentId="content-1" isSaved={false} saveCount={2} />
      </QueryClientProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(
      screen.getByRole('button', { name: 'Remove from saved' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(mutateAsync).toHaveBeenCalledWith(true)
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
        <Mark contentId="content-1" isSaved={false} saveCount={2} />
      </QueryClientProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(
      screen.getByRole('button', { name: 'Remove from saved' }),
    ).toBeInTheDocument()

    rejectMutation(new Error('Request failed'))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute(
        'aria-pressed',
        'false',
      )
    })
  })
})
