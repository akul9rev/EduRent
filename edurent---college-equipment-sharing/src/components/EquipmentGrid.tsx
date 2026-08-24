import React from 'react';
import { Equipment } from '../types';
import { EquipmentCard } from './EquipmentCard';
import { EquipmentCardSkeleton } from './LoadingState';
import { EmptyState } from './EmptyState';
import { PackageSearch, RotateCcw } from 'lucide-react';

interface EquipmentGridProps {
  equipment: Equipment[];
  isLoading?: boolean;
  onOpenRentModal?: (equipment: Equipment) => void;
  onResetFilters?: () => void;
}

export const EquipmentGrid: React.FC<EquipmentGridProps> = ({
  equipment,
  isLoading = false,
  onOpenRentModal,
  onResetFilters,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <EquipmentCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (equipment.length === 0) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="No matching laboratory equipment found"
        description="Try adjusting your keywords, expanding categories, or clearing active filters to browse all equipment."
        actionLabel={onResetFilters ? 'Clear All Filters' : undefined}
        onAction={onResetFilters}
        actionIcon={<RotateCcw className="w-4 h-4" />}
      />
    );
  }

  return (
    <div
      id="equipment-grid"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
    >
      {equipment.map((item) => (
        <EquipmentCard
          key={item.id}
          equipment={item}
          onOpenRentModal={onOpenRentModal}
        />
      ))}
    </div>
  );
};
