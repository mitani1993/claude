import { FilterType } from '@/lib/types';

interface TodoFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function TodoFilters({ currentFilter, onFilterChange }: TodoFiltersProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: '全て', value: 'all' },
    { label: '未完了', value: 'active' },
    { label: '完了', value: 'completed' },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentFilter === filter.value
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
