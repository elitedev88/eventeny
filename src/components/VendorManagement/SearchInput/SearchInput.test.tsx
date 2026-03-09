import { describe, it, expect, vi } from 'vitest'
import { render, screen, act, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchInput } from './SearchInput'

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

describe('SearchInput', () => {
  const defaultProps = {
    onSearch: vi.fn(),
  }

  it('renders with placeholder text "Search by business, name, tag, etc"', () => {
    render(<SearchInput {...defaultProps} />)
    expect(screen.getByPlaceholderText('Search by business, name, tag, etc')).toBeInTheDocument()
  })

  it('shows clear button when text is typed', async () => {
    const user = userEvent.setup()
    render(<SearchInput {...defaultProps} />)
    const input = screen.getByRole('searchbox')
    await user.type(input, 'test')
    expect(screen.getByRole('button', { name: /clear search/i })).toBeInTheDocument()
  })

  it('clear button removes text and refocuses input', async () => {
    const user = userEvent.setup()
    render(<SearchInput {...defaultProps} />)
    const input = screen.getByRole('searchbox')
    await user.type(input, 'test')
    const clearButton = screen.getByRole('button', { name: /clear search/i })
    await user.click(clearButton)
    expect(input).toHaveValue('')
    expect(input).toHaveFocus()
  })

  it('calls onSearch with debounced value', () => {
    vi.useFakeTimers()
    const onSearch = vi.fn()
    render(<SearchInput onSearch={onSearch} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'query' } })
    expect(onSearch).not.toHaveBeenCalledWith('query')
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(onSearch).toHaveBeenCalledWith('query')
    vi.useRealTimers()
  })

  it('shows result count when provided', () => {
    vi.useFakeTimers()
    render(<SearchInput {...defaultProps} resultCount={5} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'test' } })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(screen.getByText('5 results found')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('shows "No results found" when resultCount is 0', () => {
    vi.useFakeTimers()
    render(<SearchInput {...defaultProps} resultCount={0} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'test' } })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(screen.getByText('No results found')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('shows "1 result found" when resultCount is 1', () => {
    vi.useFakeTimers()
    render(<SearchInput {...defaultProps} resultCount={1} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'test' } })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(screen.getByText('1 result found')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('has proper aria-label for accessibility', () => {
    render(<SearchInput {...defaultProps} />)
    const input = screen.getByRole('searchbox', { name: /search vendor applications/i })
    expect(input).toBeInTheDocument()
    const searchRegion = screen.getByRole('search')
    expect(searchRegion).toBeInTheDocument()
  })
})
