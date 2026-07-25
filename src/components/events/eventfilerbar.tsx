import { FilterDropdown } from "../ui/filterdropdown";

interface EventFilterBarProps {
  year: string;
  type: string;
  location: string;
  years: string[];
  types: string[];
  locations: string[];
  onYearChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onLocationChange: (value: string) => void;
}

export function EventFilterBar({
  year,
  type,
  location,
  years,
  types,
  locations,
  onYearChange,
  onTypeChange,
  onLocationChange,
}: EventFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-16">
      <FilterDropdown label="EVENTS IN" value={year} options={years} onChange={onYearChange} />
      <div className="flex items-center gap-6">
        <FilterDropdown label="TYPE" value={type} options={types} onChange={onTypeChange} />
        <FilterDropdown
          label="WHERE"
          value={location}
          options={locations}
          onChange={onLocationChange}
        />
      </div>
    </div>
  );
}