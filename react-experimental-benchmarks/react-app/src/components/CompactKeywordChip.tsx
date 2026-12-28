import { Chip } from '@mui/material';

export interface CompactKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactKeywordChip({ label = 'CompactKeywordChip', onDelete }: CompactKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
