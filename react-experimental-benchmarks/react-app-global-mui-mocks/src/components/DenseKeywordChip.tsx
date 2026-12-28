import { Chip } from '@mui/material';

export interface DenseKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseKeywordChip({ label = 'DenseKeywordChip', onDelete }: DenseKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
