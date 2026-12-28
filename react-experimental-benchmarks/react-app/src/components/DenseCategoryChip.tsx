import { Chip } from '@mui/material';

export interface DenseCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseCategoryChip({ label = 'DenseCategoryChip', onDelete }: DenseCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
