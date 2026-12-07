import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, useSearchParams } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ExploreSearch } from './explore-search'

const SearchParamsPreview = () => {
  const [searchParams] = useSearchParams()
  return <output>{searchParams.get('query') ?? ''}</output>
}

describe('ExploreSearch', () => {
  afterEach(() => vi.useRealTimers())

  it('updates the query URL parameter after the debounce delay', () => {
    vi.useFakeTimers()

    render(
      <MemoryRouter>
        <ExploreSearch />
        <SearchParamsPreview />
      </MemoryRouter>,
    )

    fireEvent.change(screen.getByRole('textbox', { name: /search explore/i }), {
      target: { value: 'linen' },
    })

    expect(screen.getByRole('status')).toHaveTextContent('')

    act(() => vi.advanceTimersByTime(1000))

    expect(screen.getByRole('status')).toHaveTextContent('linen')
  })
})
