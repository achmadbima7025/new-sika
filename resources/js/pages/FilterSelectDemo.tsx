import SearchableEmployeeSelect from '@/components/searchable-select/SearchableEmployeeSelect';
import SearchableSelect from '@/components/searchable-select/SearchableSelect';
import SearchableSelectWithDebounce from '@/components/searchable-select/SearchableSelectWithDebounce';

export default function FilterSelectDemo() {
  const handleEmployeeChange = (value: number | null) => {
    console.log('Selected Employee ID:', value);
  };

  const handleGenericSelectChange = (value: string | number | null) => {
    console.log('Selected Value:', value);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Filter Select with Debounce Demo</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Employee Select (Existing Component)</h2>
          <SearchableEmployeeSelect
            label="Pilih Karyawan"
            value={null}
            onChange={handleEmployeeChange}
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Generic Searchable Select</h2>
          <SearchableSelect
            label="Pilih Item"
            value={null}
            onChange={handleGenericSelectChange}
            apiUrl="/api/items/search"
            placeholder="Cari item..."
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Searchable Select with Callback Debounce</h2>
          <SearchableSelectWithDebounce
            label="Pilih Item dengan Debounce"
            value={null}
            onChange={handleGenericSelectChange}
            apiUrl="/api/items/search"
            placeholder="Cari item dengan debounce..."
          />
        </div>
      </div>

      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <h3 className="font-semibold mb-2">Implementation Notes:</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Uses <code className="bg-gray-200 px-1 rounded">useDebounce</code> hook to delay API calls based on search input</li>
          <li>Prevents excessive API requests while user is typing</li>
          <li>Default debounce delay is 300ms</li>
          <li>Can be customized with the <code className="bg-gray-200 px-1 rounded">useDebounceCallback</code> hook for more complex scenarios</li>
        </ul>
      </div>
    </div>
  );
}