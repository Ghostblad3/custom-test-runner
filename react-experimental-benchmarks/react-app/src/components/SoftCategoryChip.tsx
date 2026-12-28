import { Chip } from '@mui/material';

export interface SoftCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftCategoryChip({ label = 'SoftCategoryChip', onDelete }: SoftCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
