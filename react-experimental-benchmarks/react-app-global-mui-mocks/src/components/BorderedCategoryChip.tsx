import { Chip } from '@mui/material';

export interface BorderedCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedCategoryChip({ label = 'BorderedCategoryChip', onDelete }: BorderedCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
