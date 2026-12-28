import { Chip } from '@mui/material';

export interface LargeCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeCategoryChip({ label = 'LargeCategoryChip', onDelete }: LargeCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
