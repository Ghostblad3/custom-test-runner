import { Chip } from '@mui/material';

export interface StackedCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedCategoryChip({ label = 'StackedCategoryChip', onDelete }: StackedCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
