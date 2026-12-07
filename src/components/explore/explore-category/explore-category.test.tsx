import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, useSearchParams } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { ExploreCategory } from './explore-category'

const SearchParamsPreview = () => {
  const [searchParams] = useSearchParams()
  return <output>{searchParams.get('category') ?? ''}</output>
}

describe('ExploreCategory', () => {
  it('adds the selected category to the URL', () => {
    render(
      <MemoryRouter>
        <ExploreCategory />
        <SearchParamsPreview />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Beauty' }))

    expect(screen.getByRole('button', { name: 'Beauty' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('status')).toHaveTextContent('Beauty')
  })
})
