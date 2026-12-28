import { Chip } from '@mui/material';

export interface StackedKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedKeywordChip({ label = 'StackedKeywordChip', onDelete }: StackedKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
