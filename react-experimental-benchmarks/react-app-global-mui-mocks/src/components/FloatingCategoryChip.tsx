import { Chip } from '@mui/material';

export interface FloatingCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingCategoryChip({ label = 'FloatingCategoryChip', onDelete }: FloatingCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
