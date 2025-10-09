import React from "react";
import Button from "./Button";
import Select from "./Select";
import Card from "./Card";
import { RiRefreshLine } from "@remixicon/react";
import { PATIENT_GENDERS } from "../constants/patient";

interface FilterProps {
  sortBy: "name" | "age" | "gender";
  sortOrder: "asc" | "desc";
  genderFilter: string;
  onSortByChange: (sortBy: "name" | "age" | "gender") => void;
  onSortOrderChange: (sortOrder: "asc" | "desc") => void;
  onGenderFilterChange: (gender: string) => void;
  onClearFilters: () => void;
}

const Filter: React.FC<FilterProps> = ({
  sortBy,
  sortOrder,
  genderFilter,
  onSortByChange,
  onSortOrderChange,
  onGenderFilterChange,
  onClearFilters,
}) => {
  const sortByOptions = [
    { value: "name", label: "Name" },
    { value: "age", label: "Age" },
    { value: "gender", label: "Gender" },
  ];

  const sortOrderOptions = [
    { value: "asc", label: "Ascending" },
    { value: "desc", label: "Descending" },
  ];

  const genderOptions = [
    { value: "all", label: "All" },
    ...PATIENT_GENDERS.map((gender) => ({
      value: gender.toLowerCase(),
      label: gender,
    })),
  ];

  return (
    <Card className="mb-6">
      <div className="flex flex-wrap gap-4">
        {/* Sort By */}
        <div className="flex items-center gap-2">
          <Select
            value={sortBy}
            onChange={(value) =>
              onSortByChange(value as "name" | "age" | "gender")
            }
            options={sortByOptions}
            label="Sort by:"
            className="min-w-[120px]"
          />
        </div>

        {/* Sort Order */}
        <div className="flex items-center gap-2">
          <Select
            value={sortOrder}
            onChange={(value) => onSortOrderChange(value as "asc" | "desc")}
            options={sortOrderOptions}
            label="Order:"
            className="min-w-[120px]"
          />
        </div>

        {/* Gender Filter */}
        <div className="flex items-center gap-2">
          <Select
            value={genderFilter}
            onChange={onGenderFilterChange}
            options={genderOptions}
            label="Gender:"
            className="min-w-[120px]"
          />
        </div>

        {/* Clear Filters */}
        <div className="flex items-end">
          <Button
            variant="ghost"
            onClick={onClearFilters}
            className="text-sm"
            prefix={<RiRefreshLine size={16} />}
          >
            Clear Filters
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default Filter;
