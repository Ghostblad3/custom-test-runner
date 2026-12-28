import { Chip } from '@mui/material';

export interface CompactCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactCategoryChip({ label = 'CompactCategoryChip', onDelete }: CompactCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
