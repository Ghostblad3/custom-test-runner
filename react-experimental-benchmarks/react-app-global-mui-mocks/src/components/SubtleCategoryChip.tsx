import { Chip } from '@mui/material';

export interface SubtleCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleCategoryChip({ label = 'SubtleCategoryChip', onDelete }: SubtleCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
