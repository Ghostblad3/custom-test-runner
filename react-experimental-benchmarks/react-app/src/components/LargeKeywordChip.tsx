import { Chip } from '@mui/material';

export interface LargeKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeKeywordChip({ label = 'LargeKeywordChip', onDelete }: LargeKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
