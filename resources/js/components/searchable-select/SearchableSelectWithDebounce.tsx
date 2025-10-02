import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState, useEffect, useRef } from 'react';
import { useDebounceCallback } from '@/hooks/use-debounce-callback';

interface SelectOption {
  id: string | number;
  label: string;
  [key: string]: unknown;
}

interface SearchableSelectWithDebounceProps<T = SelectOption> {
  label: string;
  value: string | number | null | undefined;
  onChange: (value: string | number | null) => void;
  error?: string;
  initialOptions?: T[];
  apiUrl: string;
  placeholder?: string;
  optionLabelKey?: keyof T;
  optionValueKey?: keyof T;
  debounceDelay?: number;
}

export default function SearchableSelectWithDebounce<T extends SelectOption>({
  label,
  value,
  onChange,
  error,
  initialOptions = [],
  apiUrl,
  placeholder = 'Cari...',
  optionLabelKey = 'label' as keyof T,
  optionValueKey = 'id' as keyof T,
  debounceDelay = 300,
}: SearchableSelectWithDebounceProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [options, setOptions] = useState<T[]>(initialOptions);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedOption, setSelectedOption] = useState<T | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // Fetch options based on search term with debounce
  const fetchOptions = (term: string) => {
    if (term.trim() === '') {
      setOptions(initialOptions);
    } else {
      setIsSearching(true);
      const searchUrl = `${apiUrl}?q=${encodeURIComponent(term)}`;
      
      fetch(searchUrl)
        .then(response => response.json())
        .then(data => {
          setOptions(data);
          setIsSearching(false);
        })
        .catch(() => {
          setOptions([]);
          setIsSearching(false);
        });
    }
  };

  const debouncedFetchOptions = useDebounceCallback(fetchOptions, debounceDelay);

  useEffect(() => {
    debouncedFetchOptions(searchTerm);
  }, [searchTerm, debouncedFetchOptions]);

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
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></div>
          </div>
        )}
        
        {showDropdown && (
          <div className="absolute z-10 mt-1 w-full border bg-popover rounded-md shadow-md max-h-60 overflow-y-auto">
            {options.length > 0 ? (
              options.map((option) => (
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
                {searchTerm ? 'Tidak ditemukan' : 'Ketik untuk mencari'}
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