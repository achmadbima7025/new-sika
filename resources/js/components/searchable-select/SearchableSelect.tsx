import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState, useEffect, useRef } from 'react';
import { useDebounce } from '@/hooks/use-debounce';

interface SearchableSelectOption {
  id: string | number;
  label: string;
  [key: string]: unknown;
}

interface SearchableSelectProps<T = SearchableSelectOption> {
  label: string;
  value: string | number | null | undefined;
  onChange: (value: string | number | null) => void;
  error?: string;
  initialOptions?: T[];
  optionLabelKey?: keyof T;
  optionValueKey?: keyof T;
  placeholder?: string;
  apiUrl: string;
  searchParam?: string;
  loadingComponent?: React.ReactNode;
  noResultsText?: string;
  emptySearchText?: string;
}

export default function SearchableSelect<T extends SearchableSelectOption>({
  label,
  value,
  onChange,
  error,
  initialOptions = [],
  optionLabelKey = 'label' as keyof T,
  optionValueKey = 'id' as keyof T,
  placeholder = 'Cari...',
  apiUrl,
  searchParam = 'q',
  loadingComponent,
  noResultsText = 'Tidak ditemukan',
  emptySearchText = 'Ketik untuk mencari',
}: SearchableSelectProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<T[]>(initialOptions);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedOption, setSelectedOption] = useState<T | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounce the search term to avoid too many API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Set initial selected option based on value
  useEffect(() => {
    if (value && initialOptions.length > 0) {
      const option = initialOptions.find(opt => opt[optionValueKey] === value);
      if (option) {
        setSelectedOption(option);
        setSearchTerm(option[optionLabelKey] as string);
      } else {
        setSelectedOption(null);
        setSearchTerm('');
      }
    } else if (!value) {
      setSelectedOption(null);
      setSearchTerm('');
    }
  }, [value, initialOptions, optionValueKey, optionLabelKey]);

  // Fetch options based on debounced search term
  useEffect(() => {
    if (debouncedSearchTerm.trim() === '') {
      setFilteredOptions(initialOptions);
    } else {
      setIsSearching(true);
      const searchUrl = `${apiUrl}?${searchParam}=${encodeURIComponent(debouncedSearchTerm)}`;
      
      fetch(searchUrl)
        .then(response => response.json())
        .then(data => {
          setFilteredOptions(data);
          setIsSearching(false);
        })
        .catch(() => {
          setFilteredOptions([]);
          setIsSearching(false);
        });
    }
  }, [debouncedSearchTerm, initialOptions, apiUrl, searchParam]);

  // Handle clicks outside the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setShowDropdown(true);
  };

  const handleSelectOption = (option: T) => {
    setSelectedOption(option);
    setSearchTerm(option[optionLabelKey] as string);
    onChange(option[optionValueKey] as string | number);
    setShowDropdown(false);
  };

  const handleClearSelection = () => {
    setSelectedOption(null);
    setSearchTerm('');
    onChange(null);
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="relative" ref={dropdownRef}>
        <Input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={handleSearchChange}
          onFocus={() => setShowDropdown(true)}
        />
        {isSearching && (
          <div className="absolute right-2 top-2.5">
            {loadingComponent || (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
            )}
          </div>
        )}
        
        {showDropdown && (
          <div className="absolute z-10 mt-1 w-full border bg-popover rounded-md shadow-md max-h-60 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option[optionValueKey] as React.Key}
                  className="p-2 cursor-pointer hover:bg-accent flex items-center justify-between"
                  onClick={() => handleSelectOption(option)}
                >
                  <div>
                    <div className="font-medium">{option[optionLabelKey] as string}</div>
                  </div>
                  {selectedOption?.[optionValueKey] === option[optionValueKey] && (
                    <span className="text-green-600">✓</span>
                  )}
                </div>
              ))
            ) : (
              <div className="p-2 text-center text-muted-foreground">
                {searchTerm ? noResultsText : emptySearchText}
              </div>
            )}
          </div>
        )}
      </div>
      <input 
        type="hidden" 
        value={value || ''}
      />
      {selectedOption && (
        <div className="mt-1 flex justify-between">
          <span className="text-sm text-muted-foreground">
            Terpilih: {selectedOption[optionLabelKey] as string}
          </span>
          <button
            type="button"
            className="text-sm text-blue-600 hover:underline"
            onClick={handleClearSelection}
          >
            Hapus Pilihan
          </button>
        </div>
      )}
      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}