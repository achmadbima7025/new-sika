import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState, useEffect, useRef } from 'react';
import { useDebounce } from '@/hooks/use-debounce';

interface Karyawan {
  id: number;
  nip: string;
  nama: string;
}

interface SearchableEmployeeSelectProps {
  label: string;
  value: number | null | undefined;
  onChange: (value: number | null) => void;
  error?: string;
  initialEmployees?: Karyawan[];
}

export default function SearchableEmployeeSelect({
  label,
  value,
  onChange,
  error,
  initialEmployees = [],
}: SearchableEmployeeSelectProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredEmployees, setFilteredEmployees] = useState<Karyawan[]>(initialEmployees);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Karyawan | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounce the search term to avoid too many API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Set initial selected employee based on value
  useEffect(() => {
    if (value && initialEmployees.length > 0) {
      const employee = initialEmployees.find(emp => emp.id === value);
      if (employee) {
        setSelectedEmployee(employee);
        setSearchTerm(employee.nama);
      } else {
        setSelectedEmployee(null);
        setSearchTerm('');
      }
    } else if (!value) {
      setSelectedEmployee(null);
      setSearchTerm('');
    }
  }, [value, initialEmployees]);

  // Filter employees based on debounced search term
  useEffect(() => {
    if (debouncedSearchTerm.trim() === '') {
      setFilteredEmployees(initialEmployees);
    } else {
      setIsSearching(true);
      fetch(`/karyawan/api/search-for-selection?q=${encodeURIComponent(debouncedSearchTerm)}`)
        .then(response => response.json())
        .then(data => {
          setFilteredEmployees(data);
          setIsSearching(false);
        })
        .catch(() => {
          setFilteredEmployees([]);
          setIsSearching(false);
        });
    }
  }, [debouncedSearchTerm, initialEmployees]);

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

  const handleSelectEmployee = (employee: Karyawan) => {
    setSelectedEmployee(employee);
    setSearchTerm(employee.nama);
    onChange(employee.id);
    setShowDropdown(false);
  };

  const handleClearSelection = () => {
    setSelectedEmployee(null);
    setSearchTerm('');
    onChange(null);
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="relative" ref={dropdownRef}>
        <Input
          type="text"
          placeholder="Cari karyawan..."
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
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
                <div
                  key={employee.id}
                  className="p-2 cursor-pointer hover:bg-accent flex items-center justify-between"
                  onClick={() => handleSelectEmployee(employee)}
                >
                  <div>
                    <div className="font-medium">{employee.nama}</div>
                    <div className="text-sm text-muted-foreground">{employee.nip}</div>
                  </div>
                  {selectedEmployee?.id === employee.id && (
                    <span className="text-green-600">✓</span>
                  )}
                </div>
              ))
            ) : (
              <div className="p-2 text-center text-muted-foreground">
                {searchTerm ? 'Tidak ditemukan karyawan' : 'Ketik untuk mencari karyawan'}
              </div>
            )}
          </div>
        )}
      </div>
      <input 
        type="hidden" 
        value={value || ''}
      />
      {selectedEmployee && (
        <div className="mt-1 flex justify-between">
          <span className="text-sm text-muted-foreground">
            Terpilih: {selectedEmployee.nama}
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