import { useState, useRef, useEffect } from 'react'
import { useDebounce } from '@/hooks/useDebounce'
import { SearchIcon, CloseIcon } from '@/components/shared/icons'

interface SearchInputProps {
  onSearch: (query: string) => void
  placeholder?: string
  resultCount?: number
  value?: string
}

export function SearchInput({
  onSearch,
  placeholder = 'Search by business, name, tag, etc',
  resultCount,
  value: externalValue,
}: SearchInputProps) {
  const [value, setValue] = useState(externalValue || '')
  const debouncedValue = useDebounce(value, 300)
  const inputRef = useRef<HTMLInputElement>(null)
  const lastExternalValue = useRef(externalValue)

  useEffect(() => {
    if (externalValue !== undefined && externalValue !== lastExternalValue.current) {
      lastExternalValue.current = externalValue
      if (externalValue !== debouncedValue) {
        setValue(externalValue)
      }
    }
  }, [externalValue, debouncedValue])

  useEffect(() => {
    onSearch(debouncedValue)
  }, [debouncedValue, onSearch])

  function handleClear() {
    setValue('')
    inputRef.current?.focus()
  }

  return (
    <div className="w-full" role="search">
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
        <input
          ref={inputRef}
          type="search"
          role="searchbox"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label="Search vendor applications"
          className="w-full rounded-2xl border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 hover:border-gray-500 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none transition-colors"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded p-1 cursor-pointer transition-colors"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </div>
      {debouncedValue && resultCount !== undefined && (
        <p className="mt-1 text-xs text-gray-500" aria-live="polite">
          {resultCount > 0 && `${resultCount} result${resultCount !== 1 ? 's' : ''} found`}
        </p>
      )}
    </div>
  )
}
