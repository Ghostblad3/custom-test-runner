import { Chip } from '@mui/material';

export interface StackedCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedCityChip({ label = 'StackedCityChip', onDelete }: StackedCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
