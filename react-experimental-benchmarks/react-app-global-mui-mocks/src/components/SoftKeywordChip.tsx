import { Chip } from '@mui/material';

export interface SoftKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftKeywordChip({ label = 'SoftKeywordChip', onDelete }: SoftKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
